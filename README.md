# افغانستان — ولایت‌ها | Afghanistan Provinces

**دیتاست ولایت‌های افغانستان | Afghanistan Provinces Dataset**

یک دیتاست ساده و رایگان شامل اطلاعات ابتدایی ۳۴ ولایت افغانستان، مناسب برای استفاده در وب‌سایت‌ها و برنامه‌ها. این پروژه به سرور، کلید API یا فریم‌ورک نیاز ندارد و می‌تواند از GitHub Pages میزبانی شود.

## نسخه 0.1.0

- اطلاعات ۳۴ ولایت افغانستان
- نام ولایت به دری، پشتو و انگلیسی
- نام مرکز هر ولایت به دری، پشتو و انگلیسی
- کد ISO 3166-2
- دسته‌بندی منطقه جغرافیایی به سه زبان
- داده‌ها در قالب JSON ثابت

## استفاده

پس از انتشار مخزن در GitHub Pages، داده‌ها از این آدرس قابل دریافت خواهند بود:

`https://dari-community.github.io/Afghanistan-Provinces-API/data/provinces.json`

نمونه استفاده با JavaScript:

```js
fetch(
  "https://dari-community.github.io/Afghanistan-Provinces-API/data/provinces.json",
)
  .then((response) => response.json())
  .then((provinces) => console.log(provinces));
```

### دریافت یک ولایت بر اساس `id`

برای دریافت یک ولایت مشخص، همان فایل `provinces.json` را دریافت کرده و رکورد مورد نظر را با `id` پیدا کنید. به سرور یا API جداگانه نیاز نیست.

```js
const PROVINCES_URL =
  "https://dari-community.github.io/Afghanistan-Provinces-API/data/provinces.json";

async function getProvinceById(id) {
  const provinceId = Number(id);

  // شناسه نامعتبر (غیر عددی، اعشاری، صفر یا منفی) → null
  if (!Number.isInteger(provinceId) || provinceId < 1) {
    return null;
  }

  const response = await fetch(PROVINCES_URL);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const provinces = await response.json();
  return provinces.find((province) => province.id === provinceId) ?? null;
}

getProvinceById(14).then((province) => {
  if (province) {
    console.log(province.name.fa, province.iso_3166_2); // کابل AF-KAB
  } else {
    console.log("ولایت یافت نشد");
  }
});
```

رفتار تابع:

| ورودی                                      | نتیجه                                           |
| ------------------------------------------ | ----------------------------------------------- |
| `id` موجود، مانند `1` یا `14`              | آبجکت کامل همان ولایت، بدون تغییر در ساختار آن |
| `id` عددی که وجود ندارد، مانند `99`        | `null`                                          |
| `id` نامعتبر، مانند `"abc"`، `0`، `-1`، `2.5` | `null`                                          |
| رشته عددی، مانند `"14"`                    | به عدد تبدیل شده و ولایت کابل برگردانده می‌شود  |
| خطای شبکه یا پاسخ ناموفق                   | خطا (`Error`) پرتاب می‌شود                     |

نمونه‌ها: `getProvinceById(1)` ولایت بدخشان (`AF-BDS`) و `getProvinceById(14)` ولایت کابل (`AF-KAB`) را برمی‌گرداند.

## ساختار داده

هر رکورد شامل شناسه، نام سه‌زبانه، مرکز سه‌زبانه، کد ISO و منطقه است. نمونه:

```json
{
  "id": 14,
  "name": { "fa": "کابل", "ps": "کابل", "en": "Kabul" },
  "capital": { "fa": "کابل", "ps": "کابل", "en": "Kabul" },
  "iso_3166_2": "AF-KAB",
  "region": { "fa": "مرکز", "ps": "مرکز", "en": "Central" }
}
```

### فیلدها

| فیلد                  | توضیح                      |
| --------------------- | -------------------------- |
| `id`                  | شناسه عددی ولایت           |
| `name.fa`             | نام ولایت به دری           |
| `name.ps`             | نام ولایت به پشتو          |
| `name.en`             | نام ولایت به انگلیسی       |
| `capital.fa`          | مرکز ولایت به دری          |
| `capital.ps`          | مرکز ولایت به پشتو         |
| `capital.en`          | مرکز ولایت به انگلیسی      |
| `iso_3166_2`          | کد استاندارد ولایت         |
| `region.fa / ps / en` | منطقه جغرافیایی به سه زبان |

## منابع

اطلاعات و املای نام‌ها با مراجعه و تطبیق منابع عمومی تهیه شده‌اند:

- [UK Government — Afghanistan Toponymic Factfile](https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/1184903/Afghanistan_Toponymic_factfile.pdf)
- [Open Admin Data — Afghanistan Administrative Divisions](https://github.com/open-admin-data/afghanistan-administrative-divisions)
- [ISO 3166-2](https://www.iso.org/iso-3166-country-codes.html) برای کدهای تقسیمات کشوری

## محدودیت‌ها

این دیتاست یک مرجع عمومی و غیررسمی است. املای نام‌ها، ترجمه‌ها و نام مراکز ممکن است میان منابع تفاوت داشته باشد. به‌ویژه داده‌های پشتو نیازمند بازبینی توسط گویشور/ویراستار مسلط هستند. پیش از استفاده رسمی، اطلاعات را با منابع معتبر بررسی کنید.

## مجوز

پیش از استفاده یا بازنشر دیتاست، مجوز و شرایط منابع اصلی را بررسی کنید. شرایط مجوز کد و محتوای گردآوری‌شده ممکن است متفاوت باشد.

---

ساخته‌شده با ❤️ در **Dari Community**
