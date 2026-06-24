import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import logo from "../../assets/logos/Haush-guitars-logo.png";

function Navbar() {
  const [open, setOpen] = useState(false);
  const { i18n, t } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const navigation = [
    { name: t("nav.home"), path: "/" },
    { name: t("nav.artists"), path: "/artists" },
    { name: t("nav.instruments"), path: "/instruments" },
    { name: t("nav.about"), path: "/about" },
    { name: t("nav.contact"), path: "/contact" }
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-900 bg-[#050505]/90 backdrop-blur-md">
      
    <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* LOGO */}
        <Link to="/">
          <img src={logo} alt="HAUSH Guitars" className="h-10" />
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden items-center gap-8 text-xs tracking-tighter uppercase  text-zinc-300 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="hover:text-[#B87333] transition"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">

          {/* FLAGS */}
          <div className="flex items-center gap-2 border border-zinc-800 px-2 py-1">

            <button
              onClick={() => changeLanguage("es")}
              className={`transition hover:scale-110 ${
                i18n.language === "es" ? "opacity-100" : "opacity-40"
              }`}
            >
              <img
                src="https://flagcdn.com/w20/es.png"
                alt="Español"
                className="h-4 w-5 object-cover"
              />
            </button>

            <span className="text-zinc-700">|</span>

            <button
              onClick={() => changeLanguage("en")}
              className={`transition hover:scale-110 ${
                i18n.language === "en" ? "opacity-100" : "opacity-40"
              }`}
            >
              <img
                src="https://flagcdn.com/w20/us.png"
                alt="English"
                className="h-4 w-5 object-cover"
              />
            </button>

          </div>

          {/* HAMBURGER */}
          <button
            onClick={() => setOpen(!open)}
            className="flex flex-col gap-[5px] lg:hidden"
          >
            <span className="h-[2px] w-6 bg-white"></span>
            <span className="h-[2px] w-6 bg-white"></span>
            <span className="h-[2px] w-6 bg-white"></span>
          </button>

        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="border-t border-zinc-900 bg-[#050505] lg:hidden">
          <div className="flex flex-col gap-6 px-6 py-8 text-sm uppercase tracking-widest text-zinc-300">

            {navigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setOpen(false)}
                className="hover:text-[#B87333] transition"
              >
                {item.name}
              </Link>
            ))}

            {/* MOBILE FLAGS */}
            <div className="flex gap-6 pt-4 border-t border-zinc-800">

              <button
                onClick={() => changeLanguage("es")}
                className="flex items-center gap-2"
              >
                <img
                  src="https://flagcdn.com/w20/es.png"
                  className="h-4 w-5"
                />
                <span className={i18n.language === "es" ? "text-[#B87333]" : "text-zinc-500"}>
                  Español
                </span>
              </button>

              <button
                onClick={() => changeLanguage("en")}
                className="flex items-center gap-2"
              >
                <img
                  src="https://flagcdn.com/w20/us.png"
                  className="h-4 w-5"
                />
                <span className={i18n.language === "en" ? "text-[#B87333]" : "text-zinc-500"}>
                  English
                </span>
              </button>

            </div>

          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;