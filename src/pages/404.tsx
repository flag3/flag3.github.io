import { Link } from "waku";

// GitHub Pages serves this one file for every unknown address, so it speaks both languages.
export default function NotFoundPage() {
  return (
    <>
      <title>Page not found | flag3</title>
      <meta name="robots" content="noindex" />
      <script src="/redirect.js" />
      <h1>Page not found</h1>
      <p>There’s nothing at this address. The link may be old, or it may have a typo.</p>
      <p lang="ja">このアドレスにはページがありません。リンクが古いか、入力ミスかもしれません。</p>
      <p className="mt-6!">
        <Link to="/" className="button">
          Back to the room / <span lang="ja">部屋に戻る</span>
        </Link>
      </p>
    </>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
  } as const;
};
