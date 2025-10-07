import CTAButton from "../../ui/CTAButton.jsx";
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';

const CallToAction = () => {
  return (
    <section
      id="cta"
      className="bg-bgCta text-center py-20 px-6 scroll-mt-24"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-textLight mb-4">
        ¿Listo para empezar tu proyecto?
      </h2>

      <p className="text-textLight/90 max-w-6xl mx-auto mb-8 leading-relaxed text-balance">
        Contacta con nuestros asesores. Te ayudaremos a elegir el producto ideal
        y te brindaremos un presupuesto sin compromiso.
      </p>

      <CTAButton
        content="Contactar ahora"
        Icon={OpenInNewRoundedIcon}
        href="/contacto"
        padding="px-10 py-4"
        background="bg-primary"
        hover="hover:bg-textAccent hover:shadow-lg hover:scale-105"
        text="text-textLight font-semibold"
        target="_self"
        as="Link"
      />
    </section>
  );
};

export default CallToAction;
