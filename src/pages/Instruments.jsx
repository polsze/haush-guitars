import { Link } from "react-router-dom";

import Layout from "../components/layout/Layout";
import SEO from "../components/seo/SEO";
import Container from "../components/ui/Container";

import { instruments } from "../data/instruments";
import { useTranslation } from "react-i18next";

function Instruments() {
  const { t } = useTranslation();

  return (
    <Layout>
      <SEO
        title={t("instrumentsPage.seo.title", "Instrumentos | HAUSH GUITARS")}
        description={t(
          "instrumentsPage.seo.description",
          "Instrumentos boutique construidos artesanalmente en Argentina."
        )}
        url="https://haushguitars.com/instruments"
        schema={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: t(
            "instrumentsPage.seo.schemaName",
            "Instrumentos HAUSH GUITARS"
          ),
          description: t(
            "instrumentsPage.seo.schemaDescription",
            "Catálogo de instrumentos boutique construidos artesanalmente en Argentina."
          ),
          url: "https://haushguitars.com/instruments",
        }}
      />

      {/* HERO */}
      <section className="border-b border-zinc-900 py-12 md:py-32">
        <Container>
          <div className="max-w-4xl">
            <span className="text-xs uppercase tracking-[0.35em] text-[#B87333]">
              {t("instrumentsPage.hero.kicker", "Instrumentos")}
            </span>

            <h1 className="mt-4 text-4xl uppercase md:text-6xl">
              {t(
                "instrumentsPage.hero.title",
                "Instrumentos construidos para durar toda una vida"
              )}
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-relaxed text-zinc-400">
              {t(
                "instrumentsPage.hero.description",
                "Cada instrumento HAUSH es construido artesanalmente, combinando diseño, materiales seleccionados y una búsqueda constante de identidad sonora."
              )}
            </p>
          </div>
        </Container>
      </section>

      {/* GRID */}
      <section className="py-12 md:py-28">
        <Container>
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {instruments.map((instrument) => (
              <Link
                key={instrument.slug}
                to={`/instruments/${instrument.slug}`}
                className="group overflow-hidden border border-zinc-900 bg-zinc-950"
              >
                <div className="overflow-hidden">
                  <img
                    src={instrument.image}
                    alt={instrument.name}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                <span className="text-xs uppercase tracking-[0.25em] text-[#B87333]">
  {t(`instruments.${instrument.slug}.category`)}
</span>

<h2 className="mt-3 text-2xl uppercase transition group-hover:text-[#B87333]">
  {t(`instruments.${instrument.slug}.name`)}
</h2>

<p className="mt-3 text-zinc-500 line-clamp-3">
  {t(`instruments.${instrument.slug}.shortDescription`)}
</p>

                  <span className="mt-6 inline-block text-xs uppercase tracking-[0.25em] text-[#B87333]">
                  {t("instrumentsPage.cta", "Ver instrumento")}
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

export default Instruments;