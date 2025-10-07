import CTAButton from '@ui/CTAButton.jsx';

const Hero = () => {
  return (
    <main
      id="introduction"
      className="flex flex-col justify-center items-center text-center text-balance px-6 mb-16 h-[calc(100lvh-5.5rem)] bg-bgGray md:scroll-mt-24 scroll-mt-22"
    >
      <div className='max-w-6xl mx-auto'>
        <h2 className="text-4xl md:text-6xl text-balance font-bold mb-6 text-textLight text-shadow-textBrown text-shadow-sm">
          Transforma tus espacios con <span className='text-textAccent'>elegancia y durabilidad</span>
        </h2>
        <p className="text-lg md:text-xl text-balance text-textLight mb-8 max-w-prose mx-auto">
          Descubre nuestra exclusiva selección de revestimientos de PVC. Calidad, diseño y la mejor atención en Artemisa.
        </p>

        <CTAButton
          content="Contactanos"
          href="#cta"
          size="large"
          text="text-textLight"
          padding="px-6 py-3"
          className="mr-4"
          rel="noopener noreferrer"
          target="_self"
        />

      </div>
    </main>
  )
}

export default Hero
