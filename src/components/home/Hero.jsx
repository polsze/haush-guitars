import Container from "../ui/Container";
import { useTranslation } from "react-i18next";

import heroImage from "../../assets/images/Haush-guitars-hero.webp";

function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden py-5 ">
      <Container>
        <div className="flex flex-col-reverse gap-10 lg:grid lg:grid-cols-2 lg:items-center lg:gap-20">

          {/* TEXTO */}
          <div className="text-center lg:text-left">
            <span className="mb-4 block text-xs uppercase tracking-[0.35em] text-[#B87333] md:text-sm">
              {t("hero.location")}
            </span>

            <h1 className="mb-6 text-4xl font-semibold uppercase leading-[0.95] sm:text-5xl md:text-6xl lg:text-8xl">
              HAUSH
              <br />
              GUITARS
            </h1>

            <p className="mb-8 text-base leading-relaxed text-zinc-400 md:text-lg lg:max-w-xl">
              {t("hero.description")}
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <a
                href="/instruments"
                className="border border-[#B87333] px-8 py-3 text-sm uppercase tracking-[0.25em] transition-all duration-300 hover:bg-[#B87333] hover:text-black"
              >
                {t("hero.cta1")}
              </a>
            </div>
          </div>

          {/* IMAGEN */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-sm sm:max-w-md lg:max-w-none overflow-hidden rounded-sm">
              <img
                src={heroImage}
                alt={t("hero.description")}
                className="h-auto w-full object-cover"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}

export default Hero;
