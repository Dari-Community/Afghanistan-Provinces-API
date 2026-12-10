# د افغانستان د ولایتونو ډیټاسیټ | Afghanistan Provinces Dataset

<p align="center">
  <a href="README.md">دری</a> | <a href="README.ps.md">پښتو</a>
</p>

دا یو ساده او وړیا ډیټاسیټ دی چې د افغانستان د ۳۴ ولایتونو لومړني معلومات لري او د وېب‌پاڼو او اپلیکېشنونو لپاره مناسب دی. دا پروژه سرور، د API کلي یا فریم‌ورک ته اړتیا نه لري او د GitHub Pages له لارې کوربه کېدای شي.

## د ډیټاسیټ منځپانګه

هر ریکارډ د یوه ولایت معلومات په درېیو ژبو لري: دري (`fa`)، انګلیسي (`en`) او پښتو (`ps`):

| ساحه         | توضیح                                              |
| ------------ | -------------------------------------------------- |
| `id`         | د ولایت عددي پېژندنه (۱ تر ۳۴)                     |
| `name`       | د ولایت نوم په درېیو ژبو                           |
| `capital`    | د ولایت مرکز په درېیو ژبو                          |
| `iso_3166_2` | د ISO 3166-2 معیاري کوډ (د بېلګې په توګه `AF-KAB`) |
| `region`     | د ولایت جغرافیايي سیمه په درېیو ژبو                |

د ریکارډ بېلګه:

```json
{
  "id": 14,
  "name": { "fa": "کابل", "en": "Kabul", "ps": "کابل" },
  "capital": { "fa": "کابل", "en": "Kabul", "ps": "کابل" },
  "iso_3166_2": "AF-KAB",
  "region": { "fa": "مرکز", "en": "Central", "ps": "مرکز" }
}
```

## معلوماتو ته لاسرسی

ټول معلومات په یوه عمومي JSON فایل کې، پرته له پوستکي (extension)، شته دي:

```
https://dari-community.github.io/dataset-afghanistan-provinces/api/AfghanistanProvinces
```

د JavaScript په کارولو سره بېلګه:

```js
const response = await fetch(
  "https://dari-community.github.io/dataset-afghanistan-provinces/api/AfghanistanProvinces",
);
const data = await response.json();
console.log(data.records);
```

نورې بېلګې (Python، PHP، Go او نورې) او د معلوماتو لټون او په JSON، CSV او TSV بڼو ترلاسه کول د پروژې په وېب‌پاڼه کې شته دي.

## د پروژې جوړښت

- `index.html` — د معلوماتو د کتلو، لټون او ترلاسه کولو وېب‌پاڼه.
- `api/AfghanistanProvinces` — د ټولو معلوماتو بشپړ فایل (عمومي API).
- `api/manifest.json` او `api/data/page-*.json` — په پاڼو ویشل شوي فایلونه چې وېب‌پاڼه ترې کار اخلي.
- `assets/config.js` — د ډیټاسیټ تنظیمات (نوم، توضیح، رنګونه او ساحې).

## سرچینې

د نومونو معلومات او املا د عمومي سرچینو په کتلو او پرتله کولو سره برابر شوي دي:

- UK Government — Afghanistan Toponymic Factfile
- Open Admin Data — Afghanistan Administrative Divisions
- [ISO 3166-2](https://www.iso.org/iso-3166-country-codes.html) د هیواد د اداري ویشنې د کوډونو لپاره

## ونډه او ملاتړ

که په نومونو یا املا کې کومه تېروتنه وموندل شوه، مهرباني وکړئ د Issue له لارې یې راپور ورکړئ (د «ژبې سمون» نمونه شته). بشپړ لارښود په [CONTRIBUTING.md](CONTRIBUTING.md) او [SUPPORT.md](SUPPORT.md) کې راغلی دی.

## جواز

د کارولو شرایط په [LICENSE.md](LICENSE.md) فایل کې راغلي دي.
