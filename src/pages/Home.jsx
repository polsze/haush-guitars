import Layout from "../components/layout/Layout";
import SEO from "../components/seo/SEO";

import Hero from "../components/home/Hero";
import FeaturedArtists from "../components/home/FeaturedArtists";
import FeaturedInstruments from "../components/home/FeaturedInstruments";
import BrandStory from "../components/home/BrandStory";
import FinalCTA from "../components/home/FinalCTA";
import IndioSolariSection from "../components/home/IndioSolariSection";

function Home() {
  return (
    <Layout>
      <SEO
        title="Inicio"
        description="Instrumentos boutique construidos artesanalmente en Argentina."
        url="https://haushguitars.com"
        schema={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "HAUSH GUITARS",
          url: "https://haushguitars.com",
        }}
      />

      <Hero />
      <FeaturedArtists />
      <FeaturedInstruments />
      <BrandStory />
      <IndioSolariSection />
      <FinalCTA />
    </Layout>
  );
}

export default Home;
