import Head from "next/head";

const SEO = ({ pageTitle, metades, canonical }) => (
  <>
    <Head>
      <title>{pageTitle && `${pageTitle}`}</title>
      <meta httpEquiv="x-ua-compatible" content="ie=edge" />
      <meta name="description" content={metades} />
      {/* <meta name="robots" content="noindex, follow" /> */}
      <meta
        name="viewport"
        content="width=device-width, initial-scale=1, shrink-to-fit=no"
      />
      {/* <meta name="google-site-verification" content="cutFWqlJx6Dj174DV8oE7N_iTEKjigluyN0vH0JaGGE" /> */}
      <link rel="icon" href="/favicon.png" />

      <meta property="og:locale" content="en_US" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={metades} />
      <meta
        property="og:image"
        content="https://martechspacecastle.com/_next/static/media/MarTech-Black-Logo.1d4b0538.png"
      />
      <meta property="og:url" content="https://martechspacecastle.com" />
      <meta property="og:site_name" content="Martech Space Castle" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="Martech Space Castle" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={metades} />
      <meta
        name="twitter:image"
        content="https://martechspacecastle.com/_next/static/media/MarTech-Black-Logo.1d4b0538.png"
        
      />
    </Head>
  </>
);

export default SEO;
