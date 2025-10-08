import CTAButton from "@ui/CTAButton.jsx";
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';

const CallToAction = ({titulo, texto, boton, className }) => {
  return (
    <section
      id="cta"
      className={`text-center py-20 px-6 scroll-mt-24 ${className}`}
    >
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        {titulo}
      </h2>

      <p className="max-w-6xl mx-auto mb-8 leading-relaxed text-balance">
        {texto}
      </p>

      <CTAButton
        content={boton}
        Icon={OpenInNewRoundedIcon}
        href="/contact"
        padding="px-6 py-4"
        background="bg-primary"
        hover="hover:bg-textAccent hover:shadow-lg hover:scale-105"
        text="text-textLight font-semibold space-x-2"
        target="_self"
        as="Link"
      />
    </section>
  );
};

export default CallToAction;
