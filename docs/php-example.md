# نمونه استفاده با PHP

این مثال فایل JSON ولایت‌ها را از آدرس منتشرشده دریافت می‌کند، آن را به آرایه PHP تبدیل می‌کند و چند فیلد را نشان می‌دهد. به Composer یا بسته دیگری نیاز ندارد و فقط از امکانات خود PHP استفاده می‌کند.

## پیش‌نیازها

- PHP نسخه 7.0 یا جدیدتر
- گزینه `allow_url_fopen` روشن باشد (در بیشتر نصب‌ها به‌طور پیش‌فرض روشن است)
- افزونه `openssl` فعال باشد تا آدرس `https` خوانده شود (معمولاً فعال است)

## کد

کد زیر را در فایلی به نام `provinces.php` ذخیره کنید:

```php
<?php

$url = 'https://dari-community.github.io/Afghanistan-Provinces-API/data/provinces.json';

// file_get_contents برای خواندن آدرس اینترنتی به allow_url_fopen نیاز دارد
if (!ini_get('allow_url_fopen')) {
    echo "گزینه allow_url_fopen در تنظیمات PHP خاموش است.\n";
    exit(1);
}

// دریافت فایل JSON
$context = stream_context_create([
    'http' => [
        'timeout' => 10,
        'ignore_errors' => true, // تا کد وضعیت HTTP را خودمان بررسی کنیم
    ],
]);

$body = @file_get_contents($url, false, $context);

if ($body === false) {
    echo "دریافت اطلاعات ولایت‌ها ممکن نشد. اتصال انترنت را بررسی کنید.\n";
    exit(1);
}

// بررسی کد وضعیت HTTP، مثلاً 200 یا 404
// اگر ریدایرکت شده باشد، آخرین کد وضعیت حساب می‌شود
$status = 0;
foreach ($http_response_header as $header) {
    if (preg_match('#^HTTP/\S+\s+(\d{3})#', $header, $match)) {
        $status = (int) $match[1];
    }
}

if ($status !== 200) {
    echo "سرور پاسخ درست نداد. کد وضعیت: {$status}\n";
    exit(1);
}

// تبدیل JSON به آرایه PHP
$provinces = json_decode($body, true);

if (json_last_error() !== JSON_ERROR_NONE) {
    echo 'فایل JSON خوانده نشد: ' . json_last_error_msg() . "\n";
    exit(1);
}

if (!is_array($provinces)) {
    echo "ساختار فایل JSON درست نیست؛ باید فهرستی از ولایت‌ها باشد.\n";
    exit(1);
}

echo 'تعداد ولایت‌ها: ' . count($provinces) . "\n\n";

// خواندن چند فیلد از هر ولایت
foreach ($provinces as $province) {
    echo $province['id'] . ' - '
        . $province['name']['fa'] . ' (' . $province['name']['en'] . ') - '
        . 'مرکز: ' . $province['capital']['fa'] . ' - '
        . $province['iso_3166_2'] . "\n";
}

// پیدا کردن یک ولایت با کد ISO
$iso = 'AF-HER';
$found = null;

foreach ($provinces as $province) {
    if ($province['iso_3166_2'] === $iso) {
        $found = $province;
        break;
    }
}

echo "\n";

if ($found === null) {
    echo "ولایتی با کد «{$iso}» پیدا نشد.\n";
} else {
    echo 'نام پشتو: ' . $found['name']['ps'] . "\n";
    echo 'منطقه: ' . $found['region']['fa'] . "\n";
}
```

## اجرا

در ترمینال، در همان پوشه‌ای که فایل را ذخیره کرده‌اید، این دستور را اجرا کنید:

```bash
php provinces.php
```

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
| `allow_url_fopen` خاموش است | گزینه allow_url_fopen در تنظیمات PHP خاموش است. |
| اتصال برقرار نشد | دریافت اطلاعات ولایت‌ها ممکن نشد. اتصال انترنت را بررسی کنید. |
| سرور کدی غیر از 200 برگرداند | سرور پاسخ درست نداد. کد وضعیت: 404 |
| JSON خراب است | فایل JSON خوانده نشد: Syntax error |
| JSON فهرست نیست | ساختار فایل JSON درست نیست؛ باید فهرستی از ولایت‌ها باشد. |
| کد ISO پیدا نشد | ولایتی با کد «AF-XYZ» پیدا نشد. |

## فیلدهای استفاده‌شده

همه نام‌ها با ساختار فعلی `data/provinces.json` یکی است:

- `id`
- `name.fa`، `name.en`، `name.ps`
- `capital.fa`
- `iso_3166_2`
- `region.fa`

این فقط یک مثال برای استفاده از دیتاست است و چیزی به خود پروژه اضافه نمی‌کند.
