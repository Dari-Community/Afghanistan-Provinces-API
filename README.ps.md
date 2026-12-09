<p align="center">
  <a href="README.md">دری</a> | <a href="README.ps.md">پښتو</a>
</p>

# د افغانستان ولایتونه | Afghanistan Provinces

**د افغانستان د ولایتونو ډیټاسیټ | Afghanistan Provinces Dataset**

یو ساده او وړیا ډیټاسیټ چې د افغانستان د ۳۴ ولایتونو لومړني معلومات لري او په وېبپاڼو او اپلیکېشنونو کې د کارولو لپاره مناسب دی. دا پروژه سرور، API کیلي یا فرېم‌ورک ته اړتیا نه لري او په GitHub Pages کې کوربه کېدای شي.

## نسخه 0.1.0

- د افغانستان د ۳۴ ولایتونو معلومات
- د ولایت نوم په دري، پښتو او انګلیسي
- د هر ولایت د مرکز نوم په دري، پښتو او انګلیسي
- د ISO 3166-2 کوډ
- په درېیو ژبو د جغرافیایي سیمې ډلبندي
- معلومات د ثابت JSON په بڼه

## کارونه

کله چې ریپوزیتوری په GitHub Pages کې خپور شي، معلومات به له دې پتې څخه ترلاسه کېدای شي:

`https://dari-community.github.io/Afghanistan-Provinces-API/data/provinces.json`

د JavaScript سره د کارونې بېلګه:

```js
fetch(
  "https://dari-community.github.io/Afghanistan-Provinces-API/data/provinces.json",
)
  .then((response) => response.json())
  .then((provinces) => console.log(provinces));
```

## د معلوماتو جوړښت

هر ریکارډ پېژندنه (ID)، درې‌ژبی نوم، درې‌ژبی مرکز، د ISO کوډ او سیمه لري. بېلګه:

```json
{
  "id": 14,
  "name": { "fa": "کابل", "ps": "کابل", "en": "Kabul" },
  "capital": { "fa": "کابل", "ps": "کابل", "en": "Kabul" },
  "iso_3166_2": "AF-KAB",
  "region": { "fa": "مرکز", "ps": "مرکز", "en": "Central" }
}
```

### فیلډونه

| فیلډ                  | تشریح                          |
| --------------------- | ------------------------------ |
| `id`                  | د ولایت شمېریزه پېژندنه        |
| `name.fa`             | د ولایت نوم په دري             |
| `name.ps`             | د ولایت نوم په پښتو            |
| `name.en`             | د ولایت نوم په انګلیسي         |
| `capital.fa`          | د ولایت مرکز په دري            |
| `capital.ps`          | د ولایت مرکز په پښتو           |
| `capital.en`          | د ولایت مرکز په انګلیسي        |
| `iso_3166_2`          | د ولایت معیاري کوډ             |
| `region.fa / ps / en` | جغرافیایي سیمه په درېیو ژبو    |

## سرچینې

معلومات او د نومونو لیکدود د عامه سرچینو د کتنې او پرتله کولو له لارې برابر شوي دي:

- [UK Government — Afghanistan Toponymic Factfile](https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/1184903/Afghanistan_Toponymic_factfile.pdf)
- [Open Admin Data — Afghanistan Administrative Divisions](https://github.com/open-admin-data/afghanistan-administrative-divisions)
- [ISO 3166-2](https://www.iso.org/iso-3166-country-codes.html) د هېواد د اداري وېش د کوډونو لپاره

## محدودیتونه

دا ډیټاسیټ یوه عامه او غیررسمي سرچینه ده. د نومونو لیکدود، ژباړې او د مرکزونو نومونه ښايي په بېلابېلو سرچینو کې توپیر ولري. په ځانګړي ډول، پښتو معلومات باید د یو پوه ویناوال/ایډیټر له خوا بیا وکتل شي. له رسمي کارونې مخکې، معلومات له باوري سرچینو سره پرتله کړئ.

## جواز

د ډیټاسیټ له کارونې یا بیا خپرولو مخکې، د اصلي سرچینو جواز او شرایط وګورئ. د کوډ او راټول شوې منځپانګې د جواز شرایط ښايي یو له بل سره توپیر ولري.

---

د **Dari Community** له خوا په ❤️ جوړ شوی
