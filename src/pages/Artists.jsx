import { Link } from "react-router-dom";

import Layout from "../components/layout/Layout";
import SEO from "../components/seo/SEO";
import Container from "../components/ui/Container";

import { artists } from "../data/artists";
import { useTranslation } from "react-i18next";

function Artists() {
  const { t } = useTranslation();

  return (
    <Layout>
      <SEO
        title={`${t("artists.section")} | HAUSH GUITARS`}
        description={t("artists.description")}
        url="https://haushguitars.com/artists"
        schema={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Artistas HAUSH GUITARS",
          description: t("artists.description"),
          url: "https://haushguitars.com/artists",
        }}
      />

      {/* HERO */}
      <section className="border-b border-zinc-900 py-12 md:py-32">
        <Container>
          <div className="max-w-4xl">
            <span className="text-xs uppercase tracking-[0.35em] text-[#B87333]">
              {t("artists.section")}
            </span>

            <h1 className="mt-4 text-4xl uppercase md:text-6xl">
              {t("artists.title")}
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-relaxed text-zinc-400">
              {t("artists.description")}
            </p>
          </div>
        </Container>
      </section>

      {/* GRID */}
      <section className="py-12 md:py-28">
        <Container>
          <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
            {artists.map((artist) => (
              <Link
                key={artist.slug}
                to={`/artists/${artist.slug}`}
                className="group overflow-hidden border border-zinc-900 bg-zinc-950"
              >
                <div className="overflow-hidden">
                  <img
                    src={artist.image}
                    alt={artist.name}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <h2 className="text-xl uppercase transition group-hover:text-[#B87333]">
                    {artist.name}
                  </h2>

                  <p className="mt-2 text-sm text-zinc-500">
                    {t(`artists.${artist.slug}.band`)}
                  </p>

                  <span className="mt-6 inline-block text-xs uppercase tracking-[0.25em] text-[#B87333]">
                    {t("artists.cta", "Ver artista")}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </Layout>
  );
}

export default Artists;