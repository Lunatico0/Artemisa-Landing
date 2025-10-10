import { useParams, Link } from "react-router-dom";
import { instructionsData } from "@data/instructionsData";
import CTAButton from '@ui/CTAButton';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';

export default function InstructionDetail() {
  const { id } = useParams();
  const instructivo = instructionsData.find((item) => item.id === id);

  if (!instructivo) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h2 className="text-2xl font-semibold text-textDark mb-4">Instructivo no encontrado</h2>
        <Link
          to="/instructions"
          className="inline-block text-primary font-medium hover:underline"
        >
          ← Volver a instructivos
        </Link>
      </div>
    );
  }

  return (
    <section className="max-w-5xl mx-auto px-4 py-12 space-y-10">
      <div className="space-y-4 mb-4">
        <h1 className="text-2xl md:text-3xl font-bold text-textDark">
          {instructivo.title}
        </h1>
        <img
          src={instructivo.image}
          alt={instructivo.title}
          className="w-full rounded-xl object-cover max-h-[400px]"
        />
      </div>

      {instructivo.tools && (
        <div>
          <h2 className="text-lg text-textDark font-semibold mb-4">Herramientas necesarias</h2>
          <ul className="flex flex-wrap gap-3">
            {instructivo.tools.map((tool, i) => (
              <li
                key={i}
              >
                <CTAButton
                  background="bg-transparent"
                  className="flex items-center gap-2 border rounded-full text-sm font-medium shadow-sm !cursor-default"
                  content={tool}
                  hover="hover:bg-transparent"
                  padding='px-4 py-2'
                  text="text-textDark"
                  as='pill'
                />
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Materiales adicionales */}
      {instructivo.materials && (
        <div>
          <h2 className="text-lg font-semibold mb-4 text-textDark">
            Materiales adicionales <span className="text-cardDesc">(disponibles en Artemisa)</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {instructivo.materials.map((mat, i) => (
              <div
                key={i}
                className="rounded-xl p-4 shadow-sm hover:shadow-md transition bg-primary/40"
              >
                <h3 className="font-semibold text-textDark">{mat.name}</h3>
                <p className="text-sm text-cardDesc">{mat.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Paso a paso */}
      {instructivo.steps && (
        <div>
          <h2 className="text-lg text-textDark font-semibold mb-4">Paso a paso</h2>
          <ol className="space-y-4 border-l-2 border-primary pl-6">
            {instructivo.steps.map((step, i) => (
              <li key={i} className="relative">
                <span className="absolute -left-3 top-1.5 w-2 h-2 bg-primary rounded-full" />
                <p className="font-medium text-textDark">{step.title}</p>
                <p className="text-sm text-cardDesc">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* PDF */}
      {instructivo.pdf && (
        <div className="">
          <CTAButton
            background="bg-primary"
            className="inline-block font-medium rounded-full shadow-md transition space-x-2"
            content='Descargar Instructivo en PDF'
            hover="hover:bg-primary/90"
            href={instructivo.pdf}
            Icon={OpenInNewRoundedIcon}
            padding='px-6 py-3'
            rel="noopener noreferrer"
            size="medium"
            target="_blank"
            text="text-textLight"
          />
        </div>
      )}

      {/* Botón volver */}
      <div>
        <Link
          to="/instructions"
          className="inline-block text-primary font-medium hover:underline"
        >
          ← Volver a instructivos
        </Link>
      </div>
    </section>
  );
}
