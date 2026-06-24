import { useParams, Link } from "react-router-dom";
import { useState } from "react";

import Layout from "../../components/layout/Layout";
import SEO from "../../components/seo/SEO";
import Container from "../../components/ui/Container";

import { artists } from "../../data/artists";
import { instruments } from "../../data/instruments";

// 🔥 IMPORTANTE: tu hook de traducción (ajustalo a tu proyecto)
import { useTranslation } from "react-i18next";


function ArtistDetail() {
  const { slug } = useParams();
  const { t } = useTranslation();

  const artist = artists.find((a) => a.slug === slug);

  const instrument = instruments.find(
    (i) => i.slug === artist?.instrumentSlug
  );

  const images = [
    artist?.image2,
    artist?.imageArtist,
    artist?.imageArtist2,
    artist?.imageArtist3
  ].filter(Boolean);

  const [activeImage, setActiveImage] = useState(images[0]);

  if (!artist) {
    return <div>Artista no encontrado</div>;
  }

  const band = t(`artists.${artist.slug}.band`, artist.band);
  const description = t(
    `artists.${artist.slug}.description`,
    artist.description
  );

  const ui = {
    label: t("ui.label"),
    instrumentTitle: t("ui.instrumentTitle"),
    noInstrument: t("ui.noInstrument"),
  };

  return (
    <Layout>
      <SEO
        title={artist.name}
        description={description}
        image={artist.image}
        url={`https://haushguitars.com/artists/${artist.slug}`}
        schema={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: artist.name,
          description: description,
          image: artist.image,
          jobTitle: "Musician",
          worksFor: {
            "@type": "Organization",
            name: "HAUSH GUITARS"
          }
        }}
      />

      <section className="border-b border-zinc-900 py-12">
        <Container>
        <span className="text-xs uppercase tracking-[0.35em] text-[#B87333]">
  {ui.label}
</span>

          <h1 className="mt-4 text-4xl uppercase md:text-6xl">
            {artist.name}
          </h1>

          <p className="mt-6 text-zinc-400">{band}</p>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <div className="grid gap-16 lg:grid-cols-2">

            {/* GALERÍA */}
            <div>
              <div className="overflow-hidden border border-zinc-900">
                <img
                  src={activeImage}
                  alt={artist.name}
                  className="aspect-square w-full object-contain"
                />
              </div>

              {images.length > 1 && (
                <div className="mt-4 grid grid-cols-3 gap-4">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(img)}
                      className={`border ${
                        activeImage === img
                          ? "border-[#B87333]"
                          : "border-zinc-900"
                      }`}
                    >
                      <img
                        src={img}
                        className="aspect-square w-full object-cover"
                        alt={`${artist.name} ${i + 1}`}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* INFO */}
            <div>
              <p className="text-zinc-400 leading-relaxed">
                {description}
              </p>

              <h3 className="mt-10 text-sm uppercase tracking-[0.25em] text-[#B87333]">
  {ui.instrumentTitle}
</h3>

              {instrument ? (
                <Link to={`/instruments/${instrument.slug}`}>
                  <div className="mt-6 border border-zinc-900 p-4">
                    <img
                      src={artist.imageInstrument}
                      className="w-full object-contain max-h-[420px]"
                      alt={instrument.name}
                    />

                    <p className="mt-4 text-sm text-zinc-400">
                      {instrument.name}
                    </p>
                  </div>
                </Link>
              ) : (
                <div className="mt-6 border border-zinc-900 p-6 text-zinc-500 text-sm">
                  {ui.noInstrument}
                </div>
              )}
            </div>

          </div>
        </Container>
      </section>
    </Layout>
  );
}

export default ArtistDetail;