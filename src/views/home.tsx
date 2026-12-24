import { Meta } from "../components/meta";
import { type Lang, STRINGS } from "../i18n";

/** The diorama is the homepage, so there is nothing to show in the panel. */
export const HomeView = ({ lang }: { lang: Lang }) => (
  <>
    <Meta description={STRINGS[lang].descriptions.home} lang={lang} path="/" />
    <h1>flag3</h1>
  </>
);
