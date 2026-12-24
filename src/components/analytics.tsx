import { getEnv } from "waku";

/** Google Analytics. Left out unless the build has a measurement ID. */
export const Analytics = () => {
  const id = getEnv("GA_MEASUREMENT_ID");

  return id ? (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${id}`} />
      <script>
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag("js", new Date());
gtag("config", "${id}");`}
      </script>
    </>
  ) : null;
};
