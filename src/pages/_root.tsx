import type { ReactNode } from "react";
import { Html } from "../components/html";

export default function Root({ children }: { children: ReactNode }) {
  return (
    <Html>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>{children}</body>
    </Html>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
  } as const;
};
