import { Link } from "react-router-dom";
import logo from "../../assets/logos/Haush-guitars-logo.png";
import { company } from "../../data/company";
import { navigation } from "../../data/navigation";
import { useTranslation } from "react-i18next";

function Footer() {
  const { t } = useTranslation();

  const navigation = [
    { name: t("nav.home"), path: "/" },
    { name: t("nav.artists"), path: "/artists" },
    { name: t("nav.instruments"), path: "/instruments" },
    { name: t("nav.about"), path: "/about" },
    { name: t("nav.contact"), path: "/contact" }
  ];

  return (
    <footer className="border-t border-zinc-900 bg-[#050505]">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {/* BRAND */}
          <div>
            <img
              src={logo}
              alt={`${company.name} Logo`}
              className="h-10 w-auto"
            />

            <p className="mt-6 max-w-sm text-sm leading-relaxed text-zinc-500">
            {t("footer.description")}
            </p>
          </div>

          {/* NAVIGATION */}
          <div>
            <h3 className="mb-4 text-sm uppercase tracking-[0.25em] text-[#B87333]">
            {t("footer.navigation")}
            </h3>

            <ul className="flex flex-col">
          {navigation.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="hover:text-[#B87333] transition p-1 text-zinc-400"
            >
              {item.name}
            </Link>
          ))}
        </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="mb-4 text-sm uppercase tracking-[0.25em] text-[#B87333]">
            {t("footer.contact")}
            </h3>

            <div className="space-y-3 text-zinc-400">
              <p>
                {company.location.city}, {company.location.country}
              </p>

              <a
                href={`mailto:${company.contact.email}`}
                className="block transition hover:text-white"
              >
                {company.contact.email}
              </a>

              <a
                href={`https://wa.me/${company.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block transition hover:text-white"
              >
                {company.contact.phone}
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-16 border-t border-zinc-900 pt-8">
          <div className="flex flex-col gap-4 text-sm text-zinc-600 md:flex-row md:items-center md:justify-between">
            <p>
              © {new Date().getFullYear()} {company.name}. {t("footer.rights")}
            </p>

            <div className="flex flex-col items-start gap-1 md:items-end">
              <a
                href="https://pbxdigital.com.ar"
                target="_blank"
                rel="noopener noreferrer"
                className="uppercase tracking-[0.15em] transition-colors hover:text-[#B87333]"
              >
                {t("footer.credit")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
