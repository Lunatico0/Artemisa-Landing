import { Link } from "react-router-dom";
import DownloadingRoundedIcon from '@mui/icons-material/DownloadingRounded';

export default function InstructionCard({ title, description, image, id }) {
  const handleDownload = (e) => {
    e.preventDefault();      // evita que el <Link> navegue
    e.stopPropagation();     // detiene la burbuja del click
    window.open(`/pdfs/instructions/${id}.pdf`, "_blank");
  };

  return (
    <Link
      to={`/instructions/${id}`}
      className="flex flex-col md:flex-row items-start gap-4 p-4 rounded-xl bg-bgLight shadow-sm hover:shadow-md transition-shadow group"
    >
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-textDark mb-1 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-base text-textAccent/70">{description}</p>

        <span
          onClick={handleDownload}
          className="mt-3 inline-flex items-center gap-1 text-sm text-primary font-medium hover:underline cursor-pointer select-none"
        >
          <DownloadingRoundedIcon fontSize="medium" />
          Descargar PDF
        </span>
      </div>

      <img
        src={image}
        alt={title}
        loading="lazy"
        decoding="async"
        className="w-full md:w-48 max-h-48 md:max-h-36 object-cover rounded-lg text-textDark"
      />
    </Link>
  );
}
