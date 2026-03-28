export const SITE = {
  website: "https://clearmark.example/",
  author: "ClearMark",
  profile: "https://clearmark.example/about/",
  desc: "一套为 AI 与人类共同阅读优化、结构清晰的 Astro 博客主题。",
  title: "ClearMark",
  ogImage: "clearmark-og.jpg",
  lightAndDarkMode: true,
  postPerIndex: 4,
  postPerPage: 16,
  scheduledPostMargin: 15 * 60 * 1000, // 15 minutes
  showArchives: true,
  showBackButton: false, // show back button in post detail
  editPost: {
    enabled: false,
    text: "Edit page",
    url: "https://github.com/0xqige/astro-clearmark-theme/tree/main/",
  },
  dynamicOgImage: true,
  dir: "ltr", // "rtl" | "auto"
  lang: "zh", // html lang code. Set this empty and default will be "en"
  timezone: "Asia/Bangkok", // Default global timezone (IANA format) https://en.wikipedia.org/wiki/List_of_tz_database_time_zones
} as const;
