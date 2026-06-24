import Container from "../ui/Container";
import { useTranslation } from "react-i18next";

function BrandStory() {
  const { t } = useTranslation();

  return (
    <section className="border-t border-zinc-900 py-24 bg-black md:mt-10">
      <Container>

        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

          {/* TEXT */}
          <div>
            <span className="text-xs uppercase tracking-[0.35em] text-[#B87333]">
              {t("brandStory.kicker")}
            </span>

            <h2 className="mt-4 text-4xl font-semibold uppercase md:text-5xl">
              {t("brandStory.title")}
            </h2>

            <p className="mt-6 text-zinc-400 leading-relaxed">
              {t("brandStory.p1")}
            </p>

            <p className="mt-4 text-zinc-400 leading-relaxed">
              {t("brandStory.p2")}
            </p>
          </div>

          {/* VISUAL BLOCK */}
          <div className="border border-zinc-900 bg-zinc-950 p-10">
            <div className="space-y-6">

              <div>
                <p className="text-3xl font-semibold text-white">+10</p>
                <p className="text-sm text-zinc-500 uppercase tracking-widest">
                  {t("brandStory.stat1")}
                </p>
              </div>

              <div>
                <p className="text-3xl font-semibold text-white">100%</p>
                <p className="text-sm text-zinc-500 uppercase tracking-widest">
                  {t("brandStory.stat2")}
                </p>
              </div>

              <div>
                <p className="text-3xl font-semibold text-white">
                  {t("brandStory.stat3Value")}
                </p>
                <p className="text-sm text-zinc-500 uppercase tracking-widest">
                  {t("brandStory.stat3")}
                </p>
              </div>

            </div>
          </div>

        </div>

      </Container>
    </section>
  );
}

export default BrandStory;