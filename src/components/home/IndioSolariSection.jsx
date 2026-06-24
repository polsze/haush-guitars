import Container from "../ui/Container";
import { useTranslation } from "react-i18next";

import img1 from "../../assets/images/indio-solari-haush-guitars.webp";
import img2 from "../../assets/images/indio-solari-haush-guitars-2.webp";

function IndioSolariSection() {
  const { t } = useTranslation();

  return (
    <section className="border-t border-zinc-900 py-24 bg-black md:mt-10">
      <Container>

        {/* HEADER */}
        <div className="max-w-3xl">

          <span className="text-xs uppercase tracking-[0.35em] text-[#B87333]">
            {t("indioSection.kicker")}
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl uppercase leading-tight">
            {t("indioSection.title")}
          </h2>

          <p className="mt-8 text-zinc-400 leading-relaxed">
            {t("indioSection.description")}
          </p>

        </div>

        {/* IMAGES */}
        <div className="mt-16 grid md:grid-cols-2 gap-6">

          <div className="overflow-hidden border border-zinc-900">
            <img
              src={img1}
              alt={t("indioSection.imgAlt1")}
              className="w-full h-full object-cover transition duration-700"
              loading="lazy"
            />
          </div>

          <div className="overflow-hidden border border-zinc-900">
            <img
              src={img2}
              alt={t("indioSection.imgAlt2")}
              className="w-full h-full object-cover transition duration-700"
              loading="lazy"
            />
          </div>

        </div>

        {/* FOOTNOTE */}
        <div className="mt-12 max-w-2xl">
          <p className="text-sm text-zinc-500 leading-relaxed">
            {t("indioSection.footnote")}
          </p>
        </div>

      </Container>
    </section>
  );
}

export default IndioSolariSection;