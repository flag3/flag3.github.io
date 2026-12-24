import { Card, CardGrid } from "../components/card";
import { Meta } from "../components/meta";
import { DESTINATIONS, VIDEOS } from "../data";
import { type Lang, STRINGS } from "../i18n";

export const VideosView = ({ lang }: { lang: Lang }) => {
  const strings = STRINGS[lang];

  return (
    <>
      <Meta
        description={strings.descriptions.videos}
        lang={lang}
        path="/videos"
        title={strings.pages.videos}
      />
      <h1>{strings.pages.videos}</h1>
      <p>
        {strings.videosIntro} <a href={DESTINATIONS.youtube}>{strings.channel}</a>
      </p>
      {strings.inJapanese && <p>{strings.inJapanese}</p>}
      <CardGrid>
        {VIDEOS.map(({ id, title }) => (
          <li key={id}>
            <Card
              image={`https://i.ytimg.com/vi/${id}/mqdefault.jpg`}
              title={title}
              to={`https://www.youtube.com/watch?v=${id}`}
            />
          </li>
        ))}
      </CardGrid>
    </>
  );
};
