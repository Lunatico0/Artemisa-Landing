import LogoArtemisa from "@ui/LogoArtemisa.jsx";

export default function About() {
  return (
    <section
      id="about"
      className="py-20 scroll-mt-10"
    >
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-bold text-title text-center mb-12">
          Sobre <span className="text-accent">Artemisa</span>
        </h2>

        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-shrink-0 size-72 md:size-96 rounded-full bg-bgSVG flex flex-col items-center justify-center shadow-2xl">
            <LogoArtemisa className="size-48 text-textSVG fill-current" />
            <h2 className="text-textSVG text-2xl">ARTEMISA</h2>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-title mb-4">
              Pasión por el diseño de interiores
            </h3>
            <p className="text-cardDesc leading-relaxed">
              "En Artemisa, creemos que todos merecen un espacio hermoso y funcional.
              Por eso seleccionamos los mejores revestimientos de PVC, combinando
              las últimas tendencias en diseño con la máxima calidad. Nuestro
              compromiso es asesorarte para que tu proyecto sea un éxito."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
