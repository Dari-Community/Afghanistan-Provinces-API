# نمونه استفاده با Python

این مثال فایل JSON ولایت‌ها را از آدرس منتشرشده دریافت می‌کند، آن را به فهرست Python تبدیل می‌کند و چند فیلد را نشان می‌دهد. فقط از کتابخانه‌های استاندارد Python (`urllib` و `json`) استفاده شده و نصب بسته دیگری لازم نیست.

## پیش‌نیازها

- Python نسخه 3.8 یا جدیدتر

این مثال با Python 3.8، 3.10 و 3.12 اجرا و بررسی شده است.

## کد

کد زیر را در فایلی به نام `provinces.py` ذخیره کنید:

```python
import json
import socket
import sys
import urllib.error
import urllib.request

URL = "https://dari-community.github.io/Afghanistan-Provinces-API/data/provinces.json"


def load_provinces(url):
    """فایل JSON ولایت‌ها را دریافت می‌کند و فهرست ولایت‌ها را برمی‌گرداند."""
    try:
        with urllib.request.urlopen(url, timeout=10) as response:
            body = response.read()
    except urllib.error.HTTPError as error:
        sys.exit(f"سرور پاسخ درست نداد. کد وضعیت: {error.code}")
    except urllib.error.URLError as error:
        if isinstance(error.reason, (socket.timeout, TimeoutError)):
            sys.exit("زمان انتظار تمام شد. لطفاً دوباره کوشش کنید.")
        sys.exit("دریافت اطلاعات ولایت‌ها ممکن نشد. اتصال انترنت را بررسی کنید.")
    except (socket.timeout, TimeoutError):
        sys.exit("زمان انتظار تمام شد. لطفاً دوباره کوشش کنید.")

    try:
        provinces = json.loads(body.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError) as error:
        sys.exit(f"فایل JSON خوانده نشد: {error}")

    if not isinstance(provinces, list):
        sys.exit("ساختار فایل JSON درست نیست؛ باید فهرستی از ولایت‌ها باشد.")

    return provinces


def find_by_iso(provinces, iso):
    """ولایت را با کد ISO پیدا می‌کند؛ اگر نبود None برمی‌گرداند."""
    for province in provinces:
        if province["iso_3166_2"] == iso:
            return province
    return None


provinces = load_provinces(URL)

print(f"تعداد ولایت‌ها: {len(provinces)}\n")

# خواندن چند فیلد از هر ولایت
for province in provinces:
    print(
        f'{province["id"]} - {province["name"]["fa"]} ({province["name"]["en"]}) - '
        f'مرکز: {province["capital"]["fa"]} - {province["iso_3166_2"]}'
    )

# پیدا کردن یک ولایت با کد ISO
iso = "AF-HER"
found = find_by_iso(provinces, iso)

print()

if found is None:
    print(f"ولایتی با کد «{iso}» پیدا نشد.")
else:
    print(f'نام پشتو: {found["name"]["ps"]}')
    print(f'منطقه: {found["region"]["fa"]}')
```

## اجرا

در ترمینال، در همان پوشه‌ای که فایل را ذخیره کرده‌اید، این دستور را اجرا کنید:

```bash
python3 provinces.py
```

در Windows اگر `python3` کار نکرد، از `python provinces.py` یا `py provinces.py` استفاده کنید.

خروجی باید چیزی شبیه این باشد:

```text
تعداد ولایت‌ها: 34

1 - بدخشان (Badakhshan) - مرکز: فیض‌آباد - AF-BDS
2 - بادغیس (Badghis) - مرکز: قلعه‌نو - AF-BDG
...
34 - زابل (Zabul) - مرکز: قلات - AF-ZAB

نام پشتو: هرات
منطقه: غرب
```

## مدیریت خطا

اگر مشکلی پیش بیاید، برنامه یک پیام روشن نشان می‌دهد و با کد `1` بسته می‌شود:

| حالت | پیام |
| --- | --- |
| سرور کد خطا برگرداند | سرور پاسخ درست نداد. کد وضعیت: 404 |
| اتصال برقرار نشد | دریافت اطلاعات ولایت‌ها ممکن نشد. اتصال انترنت را بررسی کنید. |
| زمان انتظار (۱۰ ثانیه) تمام شد | زمان انتظار تمام شد. لطفاً دوباره کوشش کنید. |
| JSON خراب است | فایل JSON خوانده نشد: ... |
| JSON فهرست نیست | ساختار فایل JSON درست نیست؛ باید فهرستی از ولایت‌ها باشد. |
| کد ISO پیدا نشد | ولایتی با کد «AF-XYZ» پیدا نشد. |

## فیلدهای استفاده‌شده

همه نام‌ها با ساختار فعلی `data/provinces.json` یکی است:

- `id`
- `name.fa`، `name.en`، `name.ps`
- `capital.fa`
- `iso_3166_2`
- `region.fa`
