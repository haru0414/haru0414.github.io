import ndayScreenshot from "../assets/images/website/www.nday.com.tw_.webp";
import jiahescreenshot from "../assets/images/website/www.jiahe.net.tw_.webp";
import asteriskScreenshot from "../assets/images/website/www.asterisk-tech.com_.webp";
import ndayCaseList from "../assets/images/nday-app/01-case-list.webp";
import ndayCaseDetail from "../assets/images/nday-app/02-case-detail.webp";
import ndayChecklist from "../assets/images/nday-app/03-checklist.webp";
import ndayDefectLog from "../assets/images/nday-app/04-defect-log.webp";
import fanmapHome from "../assets/images/fanmap/01-home.webp";
import fanmapEvent from "../assets/images/fanmap/02-event.webp";
import fanmapPlan from "../assets/images/fanmap/03-plan.webp";
import fanmapTickets from "../assets/images/fanmap/04-tickets.webp";
import fanmapProfile from "../assets/images/fanmap/05-profile.webp";
import fanmapAdminDashboard from "../assets/images/fanmap-admin/01-dashboard.webp";
import fanmapAdminRoles from "../assets/images/fanmap-admin/02-roles.webp";
import fanmapAdminEvents from "../assets/images/fanmap-admin/03-events.webp";
import travcatLogin from "../assets/images/travcat/01-login.webp";
import travcatMap from "../assets/images/travcat/02-map.webp";
import travcatLog from "../assets/images/travcat/03-log.webp";
import travcatPlan from "../assets/images/travcat/04-plan.webp";
import travcatProfile from "../assets/images/travcat/05-profile.webp";
import linkleHome from "../assets/images/linkle/01-home.webp";
import linkleDiscover from "../assets/images/linkle/02-discover.webp";
import linkleDetail from "../assets/images/linkle/03-detail.webp";
import linkleProposals from "../assets/images/linkle/04-proposals.webp";
import linkleHistory from "../assets/images/linkle/05-history.webp";
import linklePlayer from "../assets/images/linkle/06-player.webp";
import nday3dOverview from "../assets/images/nday-3d/01-overview.webp";

// 只放結構性 / 非翻譯資料；標題為風格化英文保留。
// 描述（desc / full）依 id 放在 i18n：t(`projects.${id}.desc` | `.full`)。

// 截圖連同原生尺寸一起放。<img> 少了 width/height 瀏覽器就預留不出版位，
// 圖載入的瞬間會把下面的內容往下推（CLS）；尺寸放在這裡三個用到截圖的
// 地方（/work 卡片、詳細頁、PhoneGallery）才不會各自寫死一組數字
export interface Shot {
  src: string;
  w: number;
  h: number;
}

export interface ProjectData {
  id: string;
  title: string;
  year: string;
  color: string;
  techStack: string[];
  screenshots?: Shot[];
  // 個人專案。未標記者一律為商業專案，卡片與詳細頁會多掛一枚 SIDE PROJECT 標籤
  side?: true;
  // 截圖為手機直式。詳細頁改走直式畫廊，說明取 i18n 的 projects.<id>.shots.<i>
  portrait?: true;
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: ProjectData[] = [
  {
    id: "01",
    title: "E-COMMERCE ARC",
    year: "2026",
    color: "var(--color-nekoma)",
    techStack: [
      "Vue 3",
      "Quasar",
      "TypeScript",
      "Pinia",
      "Vue Router",
      "Axios",
      "SCSS",
      "reCAPTCHA",
      "SSR",
    ],
  },
  {
    id: "02",
    title: "OFFICIAL SITE SAGA",
    year: "2024",
    color: "var(--color-teal)",
    techStack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "TapPay",
      "LINE LIFF",
      "GA4",
      "GTM",
      "Docker",
      "GCP",
      "Nginx",
    ],
    liveUrl: "https://www.nday.com.tw/",
    screenshots: [{ src: ndayScreenshot, w: 1400, h: 831 }],
  },
  {
    id: "03",
    title: "ADMIN SYSTEM ARC",
    year: "2024",
    color: "var(--color-poster)",
    techStack: [
      "React",
      "Next.js",
      "TypeScript",
      "MUI",
      "WebSocket",
      "LINE Webhook",
      "FB / IG Webhook",
      "AI Agent",
    ],
  },
  {
    id: "04",
    title: "CLINIC SYSTEM",
    year: "2025",
    color: "#6366f1",
    techStack: [
      "React",
      "TypeScript",
      "React Hook Form",
      "Zod",
      "TanStack Query",
    ],
  },
  {
    id: "05",
    title: "EMS DASHBOARD",
    year: "2025",
    color: "#0891b2",
    techStack: [
      "React 19",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "RESTful API",
    ],
  },
  {
    id: "06",
    title: "POS CHRONICLES",
    year: "2025",
    color: "#16a34a",
    techStack: ["React", "Tailwind CSS", "WebSocket", "TypeScript"],
  },
  {
    id: "07",
    title: "SANATORIUM SITE",
    year: "2025",
    color: "#84846a",
    techStack: ["Astro", "React.js", "Git", "Swiper", "GA4 / GTM", "SEO"],
    liveUrl: "https://www.jiahe.net.tw/",
    screenshots: [{ src: jiahescreenshot, w: 1400, h: 831 }],
  },
  {
    id: "08",
    title: "CORPORATE SITE DESIGN",
    year: "2025",
    color: "#e11d48",
    techStack: ["HTML", "CSS", "JavaScript", "RWD", "UI Design", "SEO"],
    liveUrl: "https://www.asterisk-tech.com/",
    screenshots: [{ src: asteriskScreenshot, w: 1400, h: 995 }],
  },
  {
    id: "09",
    title: "TRAVCAT",
    year: "2026",
    color: "#b8574c",
    side: true,
    portrait: true,
    techStack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Zustand",
      "Expo SQLite",
      "Sentry",
      "iOS",
    ],
    screenshots: [travcatLogin, travcatMap, travcatLog, travcatPlan, travcatProfile].map(
      (src) => ({ src, w: 720, h: 1559 }),
    ),
  },
  {
    id: "10",
    title: "INSPECTION FIELD APP",
    year: "2025",
    color: "#ea580c",
    techStack: [
      "React Native",
      "Expo SDK 54",
      "TypeScript",
      "Expo SQLite",
      "Laravel API",
      "Firebase Analytics",
      "Crashlytics",
      "EAS Build",
      "EAS Update (OTA)",
      "iOS / Android",
    ],
    // App Store 上架用的行銷圖，本身已含手機構圖，走並排網格而非手機外框
    screenshots: [
      ndayCaseList,
      ndayCaseDetail,
      ndayChecklist,
      ndayDefectLog,
    ].map((src) => ({ src, w: 900, h: 1948 })),
  },
  {
    id: "11",
    title: "FANMAP",
    year: "2026",
    color: "#db2777",
    portrait: true,
    techStack: [
      "React Native 0.86",
      "Expo SDK 57",
      "Expo Router",
      "TypeScript",
      "NativeWind",
      "Reanimated",
      "react-native-maps",
      "Jest",
      "RNTL",
    ],
    screenshots: [
      fanmapHome,
      fanmapEvent,
      fanmapPlan,
      fanmapTickets,
      fanmapProfile,
    ].map((src) => ({ src, w: 720, h: 1565 })),
  },
  {
    id: "12",
    title: "FANMAP ADMIN",
    year: "2026",
    color: "#7c3aed",
    techStack: [
      "React 19",
      "Vite",
      "TypeScript",
      "TanStack Router",
      "TanStack Query",
      "TanStack Table",
      "Shadcn UI",
      "React Hook Form",
      "Zod",
      "i18next",
      "Vitest",
      "OpenAPI",
    ],
    screenshots: [fanmapAdminDashboard, fanmapAdminRoles, fanmapAdminEvents].map(
      (src) => ({ src, w: 1400, h: 875 }),
    ),
  },
  {
    id: "13",
    title: "LINKLE",
    year: "2026",
    color: "#8b5cf6",
    side: true,
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Fastify",
      "Zod",
      "PostgreSQL",
      "Prisma",
      "Clerk",
      "Turborepo",
      "Vitest",
    ],
    screenshots: [
      linkleHome,
      linkleDiscover,
      linkleDetail,
      linkleProposals,
      linkleHistory,
      linklePlayer,
    ].map((src) => ({ src, w: 1400, h: 826 })),
  },
  {
    id: "14",
    title: "INSPECTION REPORT 3D",
    year: "2026",
    color: "#0891b2",
    techStack: [
      "Three.js",
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Laravel",
      "Swoole Task",
      "PDF",
    ],
    liveUrl: "https://www.nday.com.tw/immediate/3d/",
    screenshots: [{ src: nday3dOverview, w: 1400, h: 875 }],
  },
  {
    id: "15",
    title: "OPS & SECURITY ARC",
    year: "2026",
    color: "#475569",
    techStack: [
      "Docker (multi-arch)",
      "GitLab CI",
      "GCP",
      "OpenResty / Nginx",
      "MariaDB",
      "PHP 8.4",
      "Laravel 12",
      "Node 22",
      "Slack Alerts",
    ],
  },
];
