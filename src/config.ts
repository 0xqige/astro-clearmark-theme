export const SITE = {
  website: "https://astrofusion.example/",
  author: "Astro Fusion",
  profile: "https://astrofusion.example/about/",
  desc: "一套以阅读体验为中心、保持极简结构的 Astro 博客主题。",
  title: "AstroFusion",
  ogImage: "astro-fusion-og.jpg",
  lightAndDarkMode: true,
  postPerIndex: 4,
  postPerPage: 4,
  scheduledPostMargin: 15 * 60 * 1000, // 15 minutes
  showArchives: true,
  showBackButton: false, // show back button in post detail
  editPost: {
    enabled: false,
    text: "Edit page",
    url: "",
  },
  dynamicOgImage: true,
  dir: "ltr", // "rtl" | "auto"
  lang: "zh", // html lang code. Set this empty and default will be "en"
  timezone: "Asia/Bangkok", // Default global timezone (IANA format) https://en.wikipedia.org/wiki/List_of_tz_database_time_zones
} as const;
