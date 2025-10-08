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
      <CallToAction
        titulo='¿Listo para empezar tu proyecto?'
        texto='Contacta con nuestros asesores. Te ayudaremos a elegir el producto ideal y te brindaremos un presupuesto sin compromiso.'
        boton='Contactar ahora'
        className='bg-bgCta [& > h2]text-textLight [& > p]:text-textLight/90'
      />
    </>
  );
}
