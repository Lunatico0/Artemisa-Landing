import { gallery, sections } from '@data/products'
import BentoShowcase from '../components/ui/BentoShowcase.jsx';

export default function Products() {

  return (
    <section className="max-w-6xl mx-auto px-6 py-16 space-y-20">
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
          <div className="space-y-4 min-w-sm">
            <h2 className="text-2xl font-semibold text-textDark">
              {sec.title}
            </h2>
            <p className="text-cardDesc">{sec.description}</p>
            <ul className="list-disc pl-6 text-sm text-textBrown space-y-1">
              {sec.bullets.map((b, idx) => (
                <li key={idx}>{b}</li>
              ))}
            </ul>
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
        <h3 className="text-2xl font-semibold text-textDark">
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
              className="rounded-xl object-cover h-48 w-full hover:scale-105 transition-transform"
            />
          ))}
        </div>
      </div>

      {/* CTA final */}
      <div className="bg-accent/10 rounded-2xl p-10 text-center space-y-4">
        <h4 className="text-xl font-semibold text-textDark">
          ¿Interesado en nuestros productos?
        </h4>
        <p className="text-cardDesc max-w-md mx-auto">
          Consultanos para recibir asesoramiento personalizado o solicitar tu presupuesto.
        </p>
        <a
          href="/contacto"
          className="inline-block px-6 py-3 bg-primary text-textLight font-medium rounded-full hover:bg-primary/90 transition"
        >
          Solicitar Presupuesto
        </a>
      </div>
    </section>
  );
}
