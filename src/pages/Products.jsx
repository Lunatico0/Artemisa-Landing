import { gallery, sections } from '@data/products';
import BentoShowcase from '@ui/BentoShowcase.jsx';
import HomeWorkRoundedIcon from '@mui/icons-material/HomeWorkRounded';
import TaskAltRoundedIcon from '@mui/icons-material/TaskAltRounded';
import CallToAction from '@sections/cta/CallToAction.jsx';

export default function Products() {

  return (
    <section className="max-w-6xl mx-auto px-6 py-10 space-y-20">
      {/* Intro */}
      <header className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold text-textDark">
          Nuestra Gama de Revestimientos de PVC
        </h1>
        <p className="text-cardDesc text-base md:text-lg">
          Descubrí la versatilidad y belleza de nuestros productos. Soluciones para cada
          rincón de tu hogar o proyecto.
        </p>
      </header>

      {sections.map((sec, i) => (
        <div
          key={i}
          className={`flex flex-col md:flex-row gap-10 mb-24 items-stretch md:items-center ${i % 2 !== 0 && "md:flex-row-reverse"}`}
        >
          <div className="space-y-4 sm:min-w-sm">
            <h2 className="text-xl md:text-2xl font-semibold text-textDark">
              {sec.title}
            </h2>
            <p className="text-cardDesc text-base md:text-lg">{sec.description}</p>

            {/* Características principales */}
            <div>
              <h4 className="flex text-lg md:text-lg font-semibold text-textDark mb-2 gap-x-2">
                <TaskAltRoundedIcon />
                Características principales
              </h4>
              <ul className="list-disc pl-8 text-sm md:text-base text-textBrown space-y-1">
                {sec.features.map((f, idx) => (
                  <li className='md:text-base' key={idx}>{f}</li>
                ))}
              </ul>
            </div>

            {/* Usos posibles */}
            <div className="mt-4">
              <h4 className="flex text-lg md:text-lg font-semibold text-textDark mb-2 gap-x-2">
                <HomeWorkRoundedIcon />
                Usos posibles
              </h4>
              <ul className="list-disc pl-8 text-sm md:text-base text-textBrown space-y-1">
                {sec.uses.map((u, idx) => (
                  <li key={idx}>{u}</li>
                ))}
              </ul>
            </div>
          </div>


          <div className="md:col-span-2">
            <BentoShowcase
              imageTopLeft="/images/bento/wallHex.jpg"
              imageTopRight="/images/bento/wallDimention.webp"
              imageBottomLeft="/images/bento/wallDesign.png"
              imageBottomRight="/images/bento/wallOutdoor.jpeg"
              logoUrl="/images/Artemisa.webp"
            />
          </div>
        </div>
      ))}

      {/* Galería de proyectos */}
      <div className="space-y-8 text-center">
        <h3 className="text-xl md:text-2xl font-semibold text-textDark">
          Galería de Proyectos
        </h3>
        <p className="text-cardDesc">
          Inspirate con proyectos reales realizados con revestimientos de PVC.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {gallery.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`Proyecto ${i + 1}`}
              className="rounded-xl object-cover h-48 w-full hover:scale-105 transition-transform duration-300"
            />
          ))}
        </div>
      </div>

      {/* CTA final */}
      <CallToAction
        titulo='¿Interesado en nuestros productos?'
        texto='Consultanos para recibir asesoramiento personalizado o solicitar tu presupuesto.'
        boton='Contactar ahora'
        className='bg-accent/10 [&>h2]:text-textDark [&>p]:text-cardDesc rounded-2xl p-10 text-center space-y-4'
      />
    </section>
  );
}
