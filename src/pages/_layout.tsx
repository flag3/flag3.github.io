import "../styles.css";

import type { ReactNode } from "react";
import { Diorama } from "../components/diorama";

type RootLayoutProps = { children: ReactNode };

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <div className="font-['Nunito']">
      <meta name="description" content="flag3's personal portfolio website" />
      <link rel="icon" href="/favicon.ico" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,400;0,700;1,400;1,700&display=swap"
        precedence="font"
      />
      <main className="m-6 flex flex-col items-center lg:m-0 lg:min-h-svh lg:flex-row lg:justify-center lg:pr-6">
        <Diorama />
        {children}
      </main>
    </div>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
  } as const;
};
