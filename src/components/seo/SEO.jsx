import { Helmet } from "react-helmet-async";

function SEO({
  title,
  description,
  keywords = [],
  image = "https://haushguitars.com/og-image.jpg",
  url = "https://haushguitars.com",
  type = "website",
  schema = null,
}) {
  const fullTitle = title
    ? `${title} | HAUSH GUITARS`
    : "HAUSH GUITARS | Luthier Boutique Argentino";

  return (
    <Helmet>
      {/* TITLE */}
      <title>{fullTitle}</title>

      {/* BASIC META */}
      <meta name="description" content={description} />

      {keywords.length > 0 && (
        <meta name="keywords" content={keywords.join(", ")} />
      )}

      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={url} />

      {/* OPEN GRAPH */}
      <meta property="og:site_name" content="HAUSH GUITARS" />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content="es_AR" />

      {/* TWITTER */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* EXTRA */}
      <meta name="author" content="HAUSH GUITARS" />
      <meta name="theme-color" content="#000000" />

      {/* SCHEMA.ORG (DINÁMICO) */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  );
}

export default SEO;