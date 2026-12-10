/*
 * تنظیمات اختصاصی هر دیتاست.
 * هنگام استفاده از این قالب، فقط همین فایل را برای نام، توضیحات،
 * مخزن، مسیر API و ظاهر پروژه تنظیم کنید.
 */
window.DATASET_CONFIG = {
  id: "afghanistan-provinces",
  title: "دیتاست ولایت‌های افغانستان",
  description:
    "دیتاست ساده و رایگان شامل اطلاعات ابتدایی ۳۴ ولایت افغانستان: نام، مرکز ولایت، کد ISO 3166-2 و ناحیه، به سه زبان دری، انگلیسی و پشتو؛ مناسب برای وب‌سایت‌ها و برنامه‌ها.",
  repository: "https://github.com/Dari-Community/dataset-afghanistan-provinces",
  publicBaseUrl: "https://dari-community.github.io",
  manifestUrl: "./api/manifest.json",
  dataUrl: "./api/AfghanistanProvinces",
  recordsKey: "records",
  pageSize: 10,
  locale: "fa",
  direction: "rtl",
  theme: {
    background: "#eef3ee",
    surface: "#ffffff",
    ink: "#1d2a23",
    muted: "#69776e",
    accent: "#1f6b4f",
    accentSoft: "#dcebe2",
    line: "#d0ddd2",
    code: "#1b2a22",
  },
  fields: {
    id: { label: "شناسه", visible: true },
    name: { label: "نام ولایت", visible: true },
    capital: { label: "مرکز ولایت", visible: true },
    iso_3166_2: { label: "کد ISO 3166-2", visible: true },
    region: { label: "ناحیه", visible: true },
  },
};
