# راهنمای فیلتر کردن ولایت‌ها

این راهنما برای کسانی است که تازه برنامه‌نویسی را شروع کرده‌اند. یاد می‌گیرید چطور اطلاعات ولایت‌ها را دریافت کنید و فقط بخشی را که لازم دارید جدا کنید. همه مثال‌ها با JavaScript ساده نوشته شده‌اند و به هیچ فریم‌ورک یا کتابخانه‌ای نیاز ندارند.

## ۱. دریافت دیتاست

همه ۳۴ ولایت در فایل `data/provinces.json` قرار دارند. این فایل را با `fetch` دریافت می‌کنیم:

```js
fetch("https://dari-community.github.io/Afghanistan-Provinces-API/data/provinces.json")
  .then((response) => response.json())
  .then((provinces) => {
    console.log(provinces.length); // 34

    // مثال‌های پایین را اینجا بنویسید
  });
```

`provinces` یک آرایه است و هر عضو آن یک ولایت است.

## ۲. ساختار یک ولایت

هر ولایت این شکل را دارد:

```json
{
  "id": 12,
  "name": { "fa": "هرات", "en": "Herat", "ps": "هرات" },
  "capital": { "fa": "هرات", "en": "Herat", "ps": "هرات" },
  "iso_3166_2": "AF-HER",
  "region": { "fa": "غرب", "en": "West", "ps": "لویدیځ" }
}
```

فیلدهای `name`، `capital` و `region` به سه زبان نوشته شده‌اند:

| کلید | زبان   | نمونه (`region`) |
| ---- | ------ | ---------------- |
| `fa` | دری    | `غرب`            |
| `ps` | پشتو   | `لویدیځ`         |
| `en` | انگلیسی | `West`           |

پس `province.name.fa` نام دری ولایت است و `province.region.en` نام انگلیسی منطقه.

## ۳. فیلتر کردن بر اساس منطقه

با `filter` همه ولایت‌هایی را که شرط ما را دارند، جدا می‌کنیم. نتیجه یک آرایه جدید است.

```js
const west = provinces.filter((province) => province.region.fa === "غرب");

console.log(west.length); // 3
console.log(west.map((province) => province.name.fa)); // ["بادغیس", "فراه", "هرات"]
```

همین کار را با پشتو یا انگلیسی هم می‌شود کرد:

```js
provinces.filter((province) => province.region.ps === "لویدیځ"); // همان ۳ ولایت
provinces.filter((province) => province.region.en === "West"); // همان ۳ ولایت
```

## ۴. پیدا کردن یک ولایت بر اساس نام

وقتی فقط یک ولایت را می‌خواهیم، از `find` استفاده می‌کنیم. `find` اولین ولایتی را که پیدا کند برمی‌گرداند. اگر چیزی پیدا نکند، `undefined` برمی‌گرداند.

```js
const herat = provinces.find((province) => province.name.en === "Herat");

if (herat) {
  console.log(herat.capital.fa); // هرات
} else {
  console.log("ولایت پیدا نشد.");
}
```

دقت کنید که در بعضی ولایت‌ها نام دری و پشتو کمی فرق دارد. مثلاً ننگرهار به دری `ننگرهار` و به پشتو `ننګرهار` نوشته شده است:

```js
provinces.find((province) => province.name.fa === "ننگرهار"); // ننگرهار
provinces.find((province) => province.name.ps === "ننګرهار"); // همان ولایت
```

## ۵. پیدا کردن یک ولایت بر اساس کد ISO

```js
const kabul = provinces.find((province) => province.iso_3166_2 === "AF-KAB");

console.log(kabul ? kabul.name.fa : "ولایت پیدا نشد."); // کابل
```

کدهای ISO با حروف بزرگ نوشته شده‌اند. اگر کاربر ممکن است حروف کوچک بنویسد، اول آن را بزرگ کنید:

```js
const code = "af-kab".toUpperCase(); // "AF-KAB"
```

## ۶. فایل اصلی تغییر نمی‌کند

`filter` و `find` فقط روی اطلاعاتی کار می‌کنند که در مرورگر یا برنامه شما دریافت شده است. آن‌ها چیزی از فایل `data/provinces.json` حذف یا عوض نمی‌کنند. `filter` یک آرایه جدید می‌سازد و آرایه `provinces` همچنان هر ۳۴ ولایت را دارد.

```js
const west = provinces.filter((province) => province.region.en === "West");

console.log(west.length); // 3
console.log(provinces.length); // 34
```
