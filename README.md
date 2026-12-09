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

## پیدا کردن ولایت با کد ISO

برای پیدا کردن یک ولایت با کد ISO 3166-2 (مثلاً `AF-KAB`)، از فیلد `iso_3166_2` استفاده کنید:

```js
function findProvinceByIso(provinces, code) {
  if (typeof code !== "string") {
    return null;
  }

  const iso = code.trim().toUpperCase();
  return provinces.find((province) => province.iso_3166_2 === iso) ?? null;
}

fetch(
  "https://dari-community.github.io/Afghanistan-Provinces-API/data/provinces.json",
)
  .then((response) => response.json())
  .then((provinces) => {
    showProvince(provinces, "AF-KAB"); // کابل
    showProvince(provinces, "af-her"); // هرات
    showProvince(provinces, " AF-BAL "); // بلخ
    showProvince(provinces, "AF-XYZ"); // ولایتی با کد «AF-XYZ» پیدا نشد.
  })
  .catch(() => {
    console.error("دریافت اطلاعات ولایت‌ها ممکن نشد. لطفاً دوباره کوشش کنید.");
  });

function showProvince(provinces, code) {
  const province = findProvinceByIso(provinces, code);

  if (!province) {
    console.warn(`ولایتی با کد «${String(code).trim()}» پیدا نشد.`);
    return;
  }

  console.log(province.name.fa);
}
```

- حروف کوچک و فاصله‌های اول و آخر مشکلی ندارند؛ `"af-kab"` و `" AF-KAB "` هم کابل را برمی‌گردانند.
- کد باید کامل و با `AF-` باشد؛ `"KAB"` به‌تنهایی پیدا نمی‌شود.
- اگر کد پیدا نشود یا ورودی رشته نباشد، تابع `null` برمی‌گرداند و خطایی رخ نمی‌دهد. در نمونه بالا، در این حالت پیام «ولایتی با کد ... پیدا نشد» نشان داده می‌شود.
- اگر فایل دریافت نشود (مثلاً مشکل اینترنت)، پیام «دریافت اطلاعات ولایت‌ها ممکن نشد» نشان داده می‌شود.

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
