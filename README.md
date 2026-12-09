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

## فیلتر کردن داده‌ها

اگر فقط بخشی از ولایت‌ها را لازم دارید، مثلاً ولایت‌های یک منطقه، می‌توانید بعد از دریافت فایل، آن‌ها را در سمت کاربر فیلتر کنید. فایل `data/provinces.json` تغییر نمی‌کند و همیشه همه ۳۴ ولایت را دارد.

این تابع کوچک را در پروژه خود کپی کنید:

```js
function getFieldValues(province, field) {
  const value = field.split(".").reduce((item, key) => item?.[key], province);
  return value && typeof value === "object" ? Object.values(value) : [value];
}

function filterProvinces(provinces, filters) {
  if (typeof filters === "function") {
    return provinces.filter(filters);
  }

  return provinces.filter((province) =>
    Object.entries(filters).every(([field, wanted]) => {
      const wantedValues = Array.isArray(wanted) ? wanted : [wanted];
      const values = getFieldValues(province, field);
      return wantedValues.some((item) => values.includes(item));
    }),
  );
}
```

هر فیلد دیتاست قابل فیلتر است: `id`، `name`، `capital`، `iso_3166_2` و `region`.

- اگر فقط نام فیلد را بدهید (مثلاً `region`)، مقدار در هر سه زبان بررسی می‌شود.
- اگر زبان را هم مشخص کنید (مثلاً `region.en`)، فقط همان زبان بررسی می‌شود.
- برای چند مقدار، یک آرایه بدهید. ولایتی برگردانده می‌شود که با یکی از آن‌ها برابر باشد.
- اگر چند فیلد بدهید، ولایت باید با همه آن‌ها مطابقت داشته باشد.
- برای شرط‌های دیگر می‌توانید به‌جای آبجکت، یک تابع بدهید.
- مقایسه دقیق است؛ یعنی `"East"` با `"east"` یکی نیست.
- اگر چیزی پیدا نشود، یک آرایه خالی (`[]`) برگردانده می‌شود.

نمونه‌ها:

```js
fetch(
  "https://dari-community.github.io/Afghanistan-Provinces-API/data/provinces.json",
)
  .then((response) => response.json())
  .then((provinces) => {
    // ولایت‌های شرق (به دری، پشتو یا انگلیسی)
    filterProvinces(provinces, { region: "شرق" }); // ۴ ولایت
    filterProvinces(provinces, { region: "ختیځ" }); // همان ۴ ولایت
    filterProvinces(provinces, { "region.en": "East" }); // همان ۴ ولایت

    // چند منطقه با هم
    filterProvinces(provinces, { "region.en": ["South", "Southeast", "Southwest"] }); // ۹ ولایت

    // بر اساس کد ISO یا شناسه
    filterProvinces(provinces, { iso_3166_2: "AF-HER" }); // هرات
    filterProvinces(provinces, { id: [1, 14, 34] }); // بدخشان، کابل، زابل

    // بر اساس نام ولایت یا نام مرکز
    filterProvinces(provinces, { name: "ننګرهار" }); // ننگرهار
    filterProvinces(provinces, { "capital.en": "Mazar-i-Sharif" }); // بلخ

    // چند فیلد با هم: ولایتی در منطقه مرکز که مرکزش کابل است
    filterProvinces(provinces, { region: "مرکز", capital: "کابل" }); // کابل

    // شرط دلخواه: ولایت‌هایی که نام دری و پشتوی آن‌ها فرق دارد
    filterProvinces(provinces, (p) => p.name.fa !== p.name.ps);
  });
```

مناطق موجود در دیتاست:

| دری      | پشتو       | English   | تعداد |
| -------- | ---------- | --------- | ----- |
| مرکز     | مرکز       | Central   | ۹     |
| شمال     | شمال       | North     | ۵     |
| شمال‌شرق | شمال ختیځ  | Northeast | ۴     |
| شرق      | ختیځ       | East      | ۴     |
| جنوب‌شرق | سهیل ختیځ  | Southeast | ۴     |
| جنوب     | سهیل       | South     | ۴     |
| جنوب‌غرب | سهیل لویدیځ | Southwest | ۱     |
| غرب      | لویدیځ     | West      | ۳     |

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
