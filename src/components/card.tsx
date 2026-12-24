import type { ReactNode } from "react";
import { Link } from "waku";

type CardProps = { children?: ReactNode; image?: string; title: string; to: string };

/** One item of a grid. Links to other sites open in a new tab. */
export const Card = ({ children, image, title, to }: CardProps) => {
  const className =
    "block h-full overflow-hidden rounded border border-dusk/40 no-underline hover:border-lamp";
  const content = (
    <>
      {image && (
        <img
          src={image}
          alt=""
          width={320}
          height={180}
          loading="lazy"
          className="aspect-video w-full object-cover object-top"
        />
      )}
      <div className="p-4">
        <h2 className="m-0! text-base! leading-snug!">{title}</h2>
        {children && <div className="mt-2 text-sm text-dusk">{children}</div>}
      </div>
    </>
  );

  return to.startsWith("/") ? (
    <Link to={`/${to.slice(1)}`} className={className}>
      {content}
    </Link>
  ) : (
    <a href={to} target="_blank" rel="noreferrer" className={className}>
      {content}
    </a>
  );
};

export const CardGrid = ({ children }: { children: ReactNode }) => (
  <ul className="mt-6 grid gap-4 sm:grid-cols-2">{children}</ul>
);
