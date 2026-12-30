import { Meta } from "../components/meta";
import { getContent } from "../content";
import { DESTINATIONS } from "../data";
import { type Lang, STRINGS } from "../i18n";
import { ICON_PATHS } from "../icons";

const LINKS = ["x", "github", "youtube", "blog"] as const;

export const AboutView = ({ lang }: { lang: Lang }) => {
  const { default: Content } = getContent(lang, "about");
  const strings = STRINGS[lang];

  return (
    <>
      <Meta
        description={strings.descriptions.about}
        lang={lang}
        path="/about"
        title={strings.objects.about}
      />
      <img
        src="/profile.jpg"
        alt={strings.photo}
        width={400}
        height={400}
        className="mb-6 size-36 rounded-full sm:float-right sm:mb-4 sm:ml-6"
      />
      <Content />
      <ul className="flex flex-wrap gap-x-6 gap-y-2">
        {LINKS.map((name) => (
          <li key={name}>
            <a href={DESTINATIONS[name]} className="inline-flex items-center gap-2">
              <svg aria-hidden="true" className="size-5 fill-current" viewBox="0 0 24 24">
                <path d={ICON_PATHS[name]} />
              </svg>
              {strings.pages[name]}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
};
