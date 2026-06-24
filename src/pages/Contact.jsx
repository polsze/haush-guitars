import Layout from "../components/layout/Layout";
import SEO from "../components/seo/SEO";
import Container from "../components/ui/Container";
import { useState } from "react";
import { useTranslation } from "react-i18next";

function Contact() {
  const { t } = useTranslation();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);

    // 🔥 CONFIG WEB3FORMS (IMPORTANTE)
    formData.append("access_key", "ee7298df-0f29-47a4-b216-bbff1ef66243");
    formData.append("_template", "table"); // 👈 FIX GMAIL (sin spans raros)
    formData.append("_subject", "Nueva consulta - HAUSH GUITARS");
    formData.append("_captcha", "false");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      setLoading(false);

      if (data.success) {
        setSuccess(true);
        e.target.reset();
      } else {
        alert(t("contact.errorSend") || "Error al enviar el mensaje");
      }
    } catch (error) {
      setLoading(false);
      alert(t("contact.errorConnection") || "Error de conexión");
    }
  };

  return (
    <Layout>
      <SEO
        title={t("contact.kicker")}
        description={t("contact.description")}
        url="https://haushguitars.com/contact"
      />

      <section className="py-24 md:py-32">
        <Container>
          {/* HEADER */}
          <div className="mb-20 max-w-3xl">
            <span className="text-xs uppercase tracking-[0.35em] text-[#B87333]">
              {t("contact.kicker")}
            </span>

            <h1 className="mt-4 text-4xl uppercase md:text-6xl">
              {t("contact.title")}
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-zinc-400">
              {t("contact.description")}
            </p>
          </div>

          <div className="grid gap-16 lg:grid-cols-[1fr_1.5fr]">
            {/* INFO */}
            <div>
              <span className="text-xs uppercase tracking-[0.35em] text-[#B87333]">
                {t("contact.info")}
              </span>

              <div className="mt-8 space-y-8">
                <div>
                  <h2 className="text-sm uppercase text-zinc-500">
                    WhatsApp
                  </h2>
                  <a
                    href="https://wa.me/5491137034641"
                    className="text-lg hover:text-[#B87333]"
                  >
                    +54 9 11 3703-4641
                  </a>
                </div>

                <div>
                  <h2 className="text-sm uppercase text-zinc-500">Email</h2>
                  <a
                    href="mailto:contacto@haushguitars.com"
                    className="text-lg hover:text-[#B87333]"
                  >
                    contacto@haushguitars.com
                  </a>
                </div>
              </div>
            </div>

            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              className="border border-zinc-900 p-6 md:p-10 space-y-6"
            >
              <input
                name="name"
                type="text"
                required
                placeholder={t("contact.form.name")}
                className="w-full border border-zinc-800 bg-transparent px-4 py-4"
              />

              <input
                name="email"
                type="email"
                required
                placeholder={t("contact.form.email")}
                className="w-full border border-zinc-800 bg-transparent px-4 py-4"
              />

              <input
                name="phone"
                type="tel"
                required
                placeholder={t("contact.form.phone")}
                className="w-full border border-zinc-800 bg-transparent px-4 py-4"
              />

              <input
                name="subject"
                type="text"
                placeholder={t("contact.form.subject")}
                className="w-full border border-zinc-800 bg-transparent px-4 py-4"
              />

              <textarea
                name="message"
                required
                rows="6"
                placeholder={t("contact.form.message")}
                className="w-full border border-zinc-800 bg-transparent px-4 py-4"
              />

              <button
                type="submit"
                className="border border-[#B87333] px-8 py-4 uppercase hover:bg-[#B87333] hover:text-black"
                disabled={loading}
              >
                {loading ? t("contact.form.sending") : t("contact.form.submit")}
              </button>

              {success && (
                <p className="text-green-500 text-sm">
                  {t("contact.form.success")}
                </p>
              )}
            </form>
          </div>
        </Container>
      </section>
    </Layout>
  );
}

export default Contact;
