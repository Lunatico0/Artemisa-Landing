import About from "@sections/about/About.jsx";
import CallToAction from "@sections/cta/CallToAction.jsx";
import FAQ from "@sections/faq/FAQ.jsx";
import FeaturedProducts from "@sections/featured/FeaturedProducts.jsx";
import Hero from "@sections/hero/Hero";
import MakeYourself from "@sections/makeYourself/MakeYourself.jsx";
import TrustSection from "@sections/trustSection/TrustSection";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <TrustSection />
      <MakeYourself />
      <About />
      <FAQ />
      <CallToAction />
    </>
  );
}
