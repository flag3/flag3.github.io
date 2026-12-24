// Facts that are the same in every language. The words live in src/content.

export const SITE_URL = "https://flag3.github.io";

export const DESTINATIONS = {
  about: "/about",
  pdfs: "/pdfs",
  videos: "/videos",
  tools: "/tools",
  blog: `${SITE_URL}/blog/`,
  x: "https://x.com/flag3833753",
  github: "https://github.com/flag3",
  youtube: "https://youtube.com/channel/UC1oz3y44DLdvMzHrwuKuYmA",
} as const;

export type Destination = keyof typeof DESTINATIONS;

export const PDFS = [
  {
    files: [
      { label: "本文", updated: "2026-06-13", url: "/pdfs/pi1.pdf" },
      {
        label: "具体例や絵など (7.4 MB)",
        updated: "2026-06-13",
        url: "/pdfs/pi1-pic.pdf",
      },
    ],
    slug: "pi1",
    updated: "2026-06-13",
  },
  {
    files: [
      {
        label: "第 1 章: Rings and Ideals",
        updated: "2021-05-15",
        url: "/pdfs/atiyah-macdonald/rings-and-ideals.pdf",
      },
      {
        label: "第 2 章: Modules",
        updated: "2023-01-15",
        url: "/pdfs/atiyah-macdonald/modules.pdf",
      },
      {
        label: "第 6 章: Chain Conditions",
        updated: "2021-05-15",
        url: "/pdfs/atiyah-macdonald/chain-conditions.pdf",
      },
    ],
    slug: "atiyah-macdonald",
    updated: "2023-01-15",
  },
];

// The name of each tool's repo is also its path on flag3.github.io.
export const TOOLS = [
  { repo: "hex-converter-gb-pokemon", slug: "hex-converter" },
  { repo: "pixel-art-editor", slug: "pixel-art-editor" },
  { repo: "vite-input-gb-pokemon", slug: "vite-input" },
  { repo: "dsum-watch", slug: "dsum-watch" },
];

// Hand-picked so outdated uploads (e.g. 【旧手順】) stay off the site.
export const VIDEOS = [
  {
    id: "Wu4-wovzTCA",
    title: "【初代ポケモン】赤でバイナリエディタを導入する手順【任意コード実行】",
  },
  {
    id: "SwoLk5DDuEY",
    title: "【初代ポケモン】ピカチュウでバイナリエディタを導入する手順【任意コード実行】",
  },
  {
    id: "OZ-jEGm5U-c",
    title:
      "【初代ポケモン】ピカチュウでバイナリエディタを導入する手順 レポートバグなし編【任意コード実行】",
  },
  {
    id: "duVQTwZMIJc",
    title:
      "【初代ポケモン】ピカチュウでバイナリエディタを導入する手順 サファリゾーン脱出バグ編【任意コード実行】",
  },
  {
    id: "8eQxwuxfbNU",
    title: "【ポケモン】金銀でバイナリエディタを導入する手順 レポートバグ編【任意コード実行】",
  },
  {
    id: "NEDm00E_qKw",
    title: "【ポケモン】クリスタルでバイナリエディタを導入する手順【任意コード実行】",
  },
  { id: "ECfuZ61HnQo", title: "【初代ポケモン】赤でバイナリエディタを使う方法【任意コード実行】" },
  {
    id: "tpF3ADmIki8",
    title: "【ポケモン】クリスタルでバイナリエディタを使う方法【任意コード実行】",
  },
  {
    id: "CI_UCqpbYbs",
    title: "【初代ポケモン】簡易版バイナリエディタの式はなぜ速い？【任意コード実行】",
  },
  {
    id: "beMeZla7dGo",
    title: "【初代ポケモン】ピカチュウ バイナリエディタ起動RTA 手持ち6匹チャート【任意コード実行】",
  },
  {
    id: "6g5L1FCeyJw",
    title: "【初代ポケモン】赤のバイナリエディタで画面全体のライフゲームを動かす【任意コード実行】",
  },
];
