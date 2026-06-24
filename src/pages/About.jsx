import Layout from "../components/layout/Layout";
import SEO from "../components/seo/SEO";
import Container from "../components/ui/Container";

import aboutImage from "../assets/images/haush-guitars-about-image.webp";
import luthierImage from "../assets/images/haush-guitars-nicolas-barrios-luthier.webp";
import { company } from "../data/company";
import { useTranslation } from "react-i18next";

function About() {
  const { t } = useTranslation();

  return (
    <Layout>
       <SEO
        title={t("about.seo.title", "Sobre HAUSH")}
        description={t(
          "about.seo.description",
          "Conocé la historia de HAUSH GUITARS y de Nicolás Barrios."
        )}
        keywords={t("about.seo.keywords", {
          returnObjects: true,
          defaultValue: [
            "nicolás barrios",
            "luthier argentino",
            "haush guitars",
          ],
        })}
        url="https://haushguitars.com/about"
        schema={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Nicolás Barrios",
          jobTitle: "Luthier",
          worksFor: {
            "@type": "Organization",
            name: "HAUSH GUITARS",
          },
        }}
      />

      {/* HERO */}
      <section className="border-b border-zinc-900 py-10 md:py-32">
        <Container>
          <div className="max-w-4xl">
            <span className="text-xs uppercase tracking-[0.35em] text-[#B87333]">
              {t("about.hero.kicker", "Sobre HAUSH")}
            </span>

            <h1 className="mt-4 text-4xl uppercase md:text-6xl">
              {t(
                "about.hero.title",
                "Instrumentos con identidad, carácter y propósito"
              )}
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-relaxed text-zinc-400">
            {t("about.hero.description")}
            </p>
          </div>
        </Container>
      </section>

      {/* MARCA */}
      <section className="py-12">
        <Container>
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div>
              <img
                src={aboutImage}
                alt={t(
                  "about.brand.imageAlt",
                  "Haush Guitars - Construcción artesanal de instrumentos boutique"
                )}
                className="w-full border border-zinc-900 object-cover"
                loading="lazy"
              />
            </div>

            <div>
              <span className="text-xs uppercase tracking-[0.35em] text-[#B87333]">
                {t("about.brand.kicker", "La marca")}
              </span>

              <h2 className="mt-4 text-4xl uppercase">
                {t(
                  "about.brand.title",
                  "Inspirados por el pueblo Haush"
                )}
              </h2>

              <div className="mt-8 space-y-6 text-zinc-400 leading-relaxed">
                {t("about.brand.paragraphs", { returnObjects: true }).map(
                  (p, i) => (
                    <p key={i}>{p}</p>
                  )
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* LUTHIER */}
      <section className="border-t border-zinc-900 py-24">
        <Container>
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div className="order-2 lg:order-1">
              <span className="text-xs uppercase tracking-[0.35em] text-[#B87333]">
                {t("about.luthier.kicker", "El luthier")}
              </span>

              <h2 className="mt-4 text-4xl uppercase">
                {company.founder}
              </h2>

              <div className="mt-8 space-y-6 text-zinc-400 leading-relaxed">
                {t("about.luthier.paragraphs", {
                  returnObjects: true,
                }).map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <img
                src={luthierImage}
                alt={t(
                  "about.luthier.imageAlt",
                  "Nicolás Barrios - Luthier de HAUSH GUITARS"
                )}
                className="w-full border border-zinc-900 object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </Container>
      </section>
    </Layout>
  );
}

export default About;
