import type { Destination } from "./data";

export const LANGS = ["en", "ja"] as const;
export type Lang = (typeof LANGS)[number];

export const localizePath = (lang: Lang, path: string): `/${string}` =>
  lang === "en" ? `/${path.slice(1)}` : `/ja${path === "/" ? "" : path}`;

/** Splits a URL path into its language and its language-free path. */
export const parsePath = (path: string) => {
  const segments = path.split("/").filter(Boolean);
  const lang: Lang = segments[0] === "ja" ? "ja" : "en";
  return { lang, page: `/${(lang === "ja" ? segments.slice(1) : segments).join("/")}` };
};

type Strings = {
  backTo: { pdfs: string; tools: string };
  channel: string;
  close: string;
  descriptions: { home: string; about: string; pdfs: string; videos: string; tools: string };
  diorama: { failed: string; label: string };
  inJapanese: string | null;
  lastUpdate: string;
  nav: string;
  /** Shown next to an object in the diorama. */
  objects: Record<Destination, string>;
  openTool: string;
  pages: Record<Destination, string>;
  pdfMistakes: string;
  photo: string;
  pictureFrom: (pdf: string) => string;
  screenshotOf: (tool: string) => string;
  source: string;
  videosIntro: string;
};

export const STRINGS: Record<Lang, Strings> = {
  en: {
    backTo: { pdfs: "All PDFs", tools: "All tools" },
    channel: "YouTube channel",
    close: "Close",
    descriptions: {
      about: "Who flag3 is: an engineer who loves mathematics and old Game Boy Pokémon games.",
      home: "flag3's homepage",
      pdfs: "Maths notes and exercise solutions by flag3",
      tools: "Small web tools by flag3 for Game Boy Pokémon games and pixel art",
      videos: "Videos by flag3 on arbitrary code execution in Generation 1 and 2 Pokémon games",
    },
    diorama: {
      failed: "The diorama could not be loaded.",
      label: "A small study at night, lit by a desk lamp, a computer and a TV",
    },
    inJapanese: "These are in Japanese.",
    lastUpdate: "Last update:",
    nav: "Pages",
    objects: {
      about: "About me",
      blog: "Blogs",
      github: "GitHub",
      pdfs: "PDFs",
      tools: "Tools",
      videos: "Videos",
      x: "X",
      youtube: "YouTube",
    },
    openTool: "Open the tool",
    pages: {
      about: "About",
      blog: "Blog",
      github: "GitHub",
      pdfs: "PDFs",
      tools: "Tools",
      videos: "Videos",
      x: "X",
      youtube: "YouTube",
    },
    pdfMistakes: "If you spot a typo or a mistake, or something is unclear, please tell me on",
    photo: "A black typewriter on a sunny wooden desk",
    pictureFrom: (pdf) => `A picture from ${pdf}`,
    screenshotOf: (tool) => `${tool} in use`,
    source: "Source code",
    videosIntro: "Recommended videos from my",
  },
  ja: {
    backTo: { pdfs: "PDF 一覧", tools: "ツール一覧" },
    channel: "YouTube チャンネル",
    close: "閉じる",
    descriptions: {
      about: "flag3 の自己紹介。数学と昔のゲームボーイのポケモンが好きなエンジニアです。",
      home: "flag3 のホームページ",
      pdfs: "flag3 が書いた数学のノートと演習問題の解答",
      tools: "ゲームボーイのポケモンやドット絵のための、flag3 の小さな Web ツール",
      videos: "初代・第2世代ポケモンの任意コード実行に関する flag3 の動画",
    },
    diorama: {
      failed: "ジオラマを読み込めませんでした。",
      label: "デスクライトとパソコンとテレビに照らされた、夜の小さな書斎",
    },
    inJapanese: null,
    lastUpdate: "最終更新:",
    nav: "ページ",
    objects: {
      about: "自己紹介",
      blog: "ブログ",
      github: "GitHub",
      pdfs: "PDF",
      tools: "ツール",
      videos: "動画",
      x: "X",
      youtube: "YouTube",
    },
    openTool: "ツールを開く",
    pages: {
      about: "自己紹介",
      blog: "ブログ",
      github: "GitHub",
      pdfs: "PDF",
      tools: "ツール",
      videos: "動画",
      x: "X",
      youtube: "YouTube",
    },
    pdfMistakes: "誤植、数学的誤り、不明点などがありましたら、こちらまでお願いします:",
    photo: "日の当たる木の机に置かれた黒いタイプライター",
    pictureFrom: (pdf) => `${pdf} に載っている図`,
    screenshotOf: (tool) => `${tool} の画面`,
    source: "ソースコード",
    videosIntro: "おすすめの動画です。ほかの動画はこちら:",
  },
};
