import BuildIcon from '@mui/icons-material/Build';
import CTAButton from "@ui/CTAButton.jsx";
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';

export default function MakeYourself() {
  return (
    <section
      id="makeYourself"
      className="py-16 bg-accent/5 scroll-mt-20"
    >
      <div className="flex flex-col items-center text-center max-w-6xl mx-auto px-6">
        <div className='rounded-full size-16 bg-accent/20 p-4 mb-6'>
          <BuildIcon
            className="size-16 text-textAccent"
            aria-hidden="true"
            fontSize={"large"}
          />
        </div>

        <h2 className="text-2xl font-bold text-title mb-6">
          Hazlo <span className="text-accent">tú mismo</span>
        </h2>

        <p className="text-cardDesc leading-relaxed mb-8 text-balance max-w-prose">
          Con nuestros instructivos detallados, instalar tus revestimientos es más fácil que nunca.
          Accede a guías paso a paso, listas de herramientas y todos los materiales que necesitas.
        </p>

        <CTAButton
          content="Ver instructivos"
          Icon={OpenInNewRoundedIcon}
          href="/instructions"
          padding="px-8 py-4"
          target="_self"
          as="Link"
          className='space-x-2'
        />

      </div>
    </section>
  );
}
