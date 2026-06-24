import { useState } from "react";
import { useParams, Link } from "react-router-dom";

import Layout from "../../components/layout/Layout";
import SEO from "../../components/seo/SEO";
import Container from "../../components/ui/Container";

import { instruments } from "../../data/instruments";
import { useTranslation } from "react-i18next";

function InstrumentDetail() {
  const { slug } = useParams();
  const { t } = useTranslation();

  const instrument = instruments.find((i) => i.slug === slug);

  const images = [
    instrument?.image,
    instrument?.image2,
    instrument?.image3,
    instrument?.image4,
  ].filter(Boolean);

  const [activeImage, setActiveImage] = useState(images[0]);

  if (!instrument) {
    return <div>Instrumento no encontrado</div>;
  }

  const name = t(`instruments.${slug}.name`);
  const category = t(`instruments.${slug}.category`);
  const shortDescription = t(`instruments.${slug}.shortDescription`);
  const description = t(
    `instruments.${slug}.description`,
    instrument.description || instrument.shortDescription || ""
  );
  const specsTitle = t("instrumentsSection.specsTitle", "Especificaciones");
  const cta = t("instrumentsSection.cta", "Consultar este instrumento");

  const specs = t(`instruments.${slug}.specs`, { returnObjects: true });

  return (
    <Layout>
      <SEO
        title={name}
        description={shortDescription}
        image={instrument.image}
        url={`https://haushguitars.com/instruments/${instrument.slug}`}
        schema={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: name,
          image: instrument.image,
          description: shortDescription,
          brand: {
            "@type": "Brand",
            name: instrument.brand,
          },
          manufacturer: {
            "@type": "Person",
            name: instrument.builder,
          },
        }}
      />

      {/* HERO */}
      <section className="border-b border-zinc-900 py-12">
        <Container>
          <span className="text-xs uppercase tracking-[0.35em] text-[#B87333]">
            {category}
          </span>

          <h1 className="mt-4 text-4xl uppercase md:text-6xl">{name}</h1>

          <p className="mt-6 max-w-3xl text-zinc-400">{shortDescription}</p>
        </Container>
      </section>

      {/* CONTENT */}
      <section className="py-12">
        <Container>
          <div className="grid gap-16 lg:grid-cols-2">
            {/* GALERÍA */}
            <div>
              <div className="overflow-hidden border border-zinc-900">
                <img
                  src={activeImage}
                  alt={name}
                  className="aspect-square w-full object-contain"
                />
              </div>

              {images.length > 1 && (
                <div className="mt-4 grid grid-cols-3 gap-4">
                  {images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveImage(image)}
                      className={`overflow-hidden border transition ${
                        activeImage === image
                          ? "border-[#B87333]"
                          : "border-zinc-900"
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${name} ${index + 1}`}
                        className="aspect-square w-full object-cover"
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* INFO */}
            <div>
              <p className="text-zinc-400 leading-relaxed">{description}</p>

              <h3 className="mt-10 text-sm uppercase tracking-[0.25em] text-[#B87333]">
                {specsTitle}
              </h3>

              <ul className="mt-6 space-y-3 text-zinc-400">
                {specs.map((spec, index) => (
                  <li key={index} className="border-b border-zinc-900 pb-3">
                    {spec}
                  </li>
                ))}
              </ul>

              <div className="mt-12">
                <Link
                  to="/contact"
                  className="inline-block border border-[#B87333] px-6 py-3 text-sm uppercase tracking-[0.2em] transition hover:bg-[#B87333] hover:text-black"
                >
                  {cta}
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </Layout>
  );
}

export default InstrumentDetail;
