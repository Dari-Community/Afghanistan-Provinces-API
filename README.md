# دیتاست ولایت‌های افغانستان | Afghanistan Provinces Dataset

<p align="center">
  <a href="README.md">دری</a> | <a href="README.ps.md">پښتو</a>
</p>

یک دیتاست ساده و رایگان شامل اطلاعات ابتدایی ۳۴ ولایت افغانستان، مناسب برای استفاده در وب‌سایت‌ها و برنامه‌ها. این پروژه به سرور، کلید API یا فریم‌ورک نیاز ندارد و می‌تواند از GitHub Pages میزبانی شود.

## محتوای دیتاست

هر رکورد اطلاعات یک ولایت را به سه زبان دری (`fa`)، انگلیسی (`en`) و پشتو (`ps`) در خود دارد:

| فیلد         | توضیح                                    |
| ------------ | ---------------------------------------- |
| `id`         | شناسه عددی ولایت (۱ تا ۳۴)               |
| `name`       | نام ولایت به سه زبان                     |
| `capital`    | مرکز ولایت به سه زبان                    |
| `iso_3166_2` | کد استاندارد ISO 3166-2 (مثلاً `AF-KAB`) |
| `region`     | ناحیه جغرافیایی ولایت به سه زبان         |

نمونه رکورد:

```json
{
  "id": 14,
  "name": { "fa": "کابل", "en": "Kabul", "ps": "کابل" },
  "capital": { "fa": "کابل", "en": "Kabul", "ps": "کابل" },
  "iso_3166_2": "AF-KAB",
  "region": { "fa": "مرکز", "en": "Central", "ps": "مرکز" }
}
```

## دسترسی به داده‌ها

تمام داده‌ها در یک فایل JSON عمومی و بدون پسوند در دسترس است:

```
https://dari-community.github.io/dataset-afghanistan-provinces/api/AfghanistanProvinces
```

نمونه استفاده با JavaScript:

```js
const response = await fetch(
  "https://dari-community.github.io/dataset-afghanistan-provinces/api/AfghanistanProvinces",
);
const data = await response.json();
console.log(data.records);
```

نمونه‌های بیشتر (Python، PHP، Go و ...) و امکان جستجو و دریافت داده‌ها با فرمت‌های JSON، CSV و TSV در صفحه وب پروژه موجود است.

## ساختار پروژه

- `index.html` — صفحه وب برای مشاهده، جستجو و دریافت داده‌ها.
- `api/AfghanistanProvinces` — فایل کامل داده‌ها (API عمومی).
- `api/manifest.json` و `api/data/page-*.json` — فایل‌های صفحه‌بندی‌شده که صفحه وب از آن‌ها استفاده می‌کند.
- `assets/config.js` — تنظیمات دیتاست (نام، توضیحات، رنگ‌ها و فیلدها).

## منابع

اطلاعات و املای نام‌ها با مراجعه و تطبیق منابع عمومی تهیه شده‌اند:

- UK Government — Afghanistan Toponymic Factfile
- Open Admin Data — Afghanistan Administrative Divisions
- [ISO 3166-2](https://www.iso.org/iso-3166-country-codes.html) برای کدهای تقسیمات کشوری

## مشارکت و پشتیبانی

اگر اشتباهی در نام‌ها یا املا دیدید، لطفاً از طریق Issue گزارش دهید (قالب «اصلاح زبان» موجود است). راهنمای کامل در [CONTRIBUTING.md](CONTRIBUTING.md) و [SUPPORT.md](SUPPORT.md) آمده است.

## مجوز

شرایط استفاده در فایل [LICENSE.md](LICENSE.md) آمده است.
