import { Helmet } from "react-helmet-async";

const SITE_URL = "https://aka-trading.com";
const SITE_NAME = "AKA Trading Est.";

interface SeoProps {
  title: string;
  description: string;
  /** Path only, e.g. "/about" — used to build the canonical URL. Defaults to "/". */
  path?: string;
  /** For pages that shouldn't be indexed (e.g. 404) — skips the canonical tag too, since pairing noindex with a canonical is a conflicting signal. */
  noIndex?: boolean;
}

function Seo({ title, description, path = "/", noIndex = false }: SeoProps) {
  // Netlify serves every route with a trailing slash (pre-rendering writes
  // each one to its own <route>/index.html) — the canonical/OG URL must
  // match that exactly, or it's telling crawlers a different URL is
  // authoritative than the one actually served.
  const normalizedPath = path.endsWith("/") ? path : `${path}/`;
  const url = `${SITE_URL}${normalizedPath}`;
  const fullTitle = path === "/" ? title : `${title} | ${SITE_NAME}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noIndex ? "noindex, follow" : "index, follow"} />
      {!noIndex && <link rel="canonical" href={url} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${SITE_URL}/assets/images/logos/akalogo2.png`} />
    </Helmet>
  );
}

export default Seo;
