import Container from "../ui/Container";
import { Link } from "react-router-dom";
import { artists } from "../../data/artists";
import { useTranslation } from "react-i18next";

function FeaturedArtists() {
  const { t } = useTranslation();

  return (
    <section className="py-24">
      <Container>

        {/* HEADER */}
        <div className="mb-16 text-center lg:text-left">

          <span className="text-xs uppercase tracking-[0.35em] text-[#B87333]">
            {t("artists.section")}
          </span>

          <h2 className="mt-4 text-4xl font-semibold uppercase md:text-5xl">
            {t("artists.title")}
          </h2>

          <p className="mt-4 text-zinc-400 md:max-w-2xl">
            {t("artists.description")}
          </p>

        </div>

        {/* GRID */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">

          {artists.map((artist) => (
            <Link
              key={artist.slug}
              to={`/artists/${artist.slug}`}
              className="group border border-zinc-900 bg-zinc-950 overflow-hidden transition hover:border-[#B87333]"
            >

              {/* IMAGE */}
              <div className="overflow-hidden">
                <img
                  src={artist.image}
                  alt={artist.alt || artist.name}
                  className="h-[320px] w-full object-cover transition duration-500 group-hover:scale-[1.05]"
                  loading="lazy"
                />
              </div>

              {/* CONTENT */}
              <div className="p-6">

                <h3 className="text-xl uppercase tracking-wide group-hover:text-[#B87333] transition">
                  {artist.name}
                </h3>

                <p className="mt-2 text-sm text-zinc-400 leading-relaxed group-hover:text-zinc-200 transition">
                  {artist.band}
                </p>

              </div>

            </Link>
          ))}

        </div>

      </Container>
    </section>
  );
}

export default FeaturedArtists;