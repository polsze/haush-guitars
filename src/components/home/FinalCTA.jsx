import { Link } from "react-router-dom";
import Container from "../ui/Container";
import { useTranslation } from "react-i18next";

function FinalCTA() {
  const { t } = useTranslation();

  return (
    <section className="border-t border-zinc-900 py-24">
      <Container>

        <div className="text-center">

          <span className="text-xs uppercase tracking-[0.35em] text-[#B87333]">
            {t("finalCTA.kicker")}
          </span>

          <h2 className="mt-6 text-4xl uppercase md:text-5xl lg:text-6xl">
            {t("finalCTA.title")}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-zinc-400">
            {t("finalCTA.description")}
          </p>

          <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">

            <Link
              to="/contact"
              className="border border-[#B87333] px-10 py-4 text-sm uppercase tracking-[0.25em] transition-all duration-300 hover:bg-[#B87333] hover:text-black"
            >
              {t("finalCTA.ctaContact")}
            </Link>

            <Link
              to="/instruments"
              className="border border-zinc-700 px-10 py-4 text-sm uppercase tracking-[0.25em] transition-all duration-300 hover:border-white"
            >
              {t("finalCTA.ctaInstruments")}
            </Link>

          </div>

        </div>

      </Container>
    </section>
  );
}

export default FinalCTA;