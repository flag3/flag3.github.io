import "../styles.css";

import type { ReactNode } from "react";
import { Analytics } from "../components/analytics";
import { Shell } from "../components/shell";

const BUILD_YEAR = new Date().getFullYear();

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <link rel="icon" href="/favicon.ico" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=DotGothic16&family=Zen+Maru+Gothic:wght@400;700&display=swap"
        precedence="font"
      />
      <Analytics />
      <Shell
        footer={
          <footer className="pointer-events-none z-20 row-start-3 px-4 py-3 text-sm text-dusk sm:px-6">
            © {BUILD_YEAR} flag3
          </footer>
        }
      >
        {children}
      </Shell>
    </>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
  } as const;
};
