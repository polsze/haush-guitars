import Container from "../ui/Container";
import { instruments } from "../../data/instruments";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function FeaturedInstruments() {
  const { t } = useTranslation();

  return (
    <section>
      <Container>

        <div className="mb-16 text-center lg:text-left">
          <span className="text-xs uppercase tracking-[0.35em] text-[#B87333]">
            {t("instrumentsSection.section")}
          </span>

          <h2 className="mt-4 text-4xl font-semibold uppercase md:text-5xl">
            {t("instrumentsSection.title")}
          </h2>

          <p className="mt-4 text-zinc-400 md:max-w-2xl">
            {t("instrumentsSection.description")}
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">

          {instruments.map((item) => {

            const name = t(`instruments.${item.slug}.name`);
            const category = t(`instruments.${item.slug}.category`);
            const description = t(`instruments.${item.slug}.shortDescription`);

            return (
              <Link
                key={item.slug}
                to={`/instruments/${item.slug}`}
                className="group overflow-hidden border border-zinc-900 bg-zinc-950 transition hover:border-[#B87333]"
              >

                <div className="h-[260px] w-full overflow-hidden bg-black">
                  <img
                    src={item.image}
                    alt={name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">

                  <p className="text-xs uppercase tracking-[0.25em] text-[#B87333]">
                    {category}
                  </p>

                  <h3 className="mt-3 text-xl uppercase tracking-wide group-hover:text-[#B87333] transition">
                    {name}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-500">
                    {description}
                  </p>

                </div>

              </Link>
            );
          })}

        </div>

      </Container>
    </section>
  );
}

export default FeaturedInstruments;