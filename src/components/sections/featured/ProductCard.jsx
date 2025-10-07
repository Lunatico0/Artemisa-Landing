import { Link } from "react-router-dom";

export default function ProductCard({ title, description, cta, image, alt, link }) {
  return (
    <article className="rounded-xl sm:w-3/4 md:w-full mx-auto shadow-md overflow-hidden transition hover:shadow-lg">
      <img
        loading='lazy'
        decoding='async'
        src={image}
        alt={alt}
        className="w-full h-56 md:h-48 object-cover"
      />
      <div className="p-5">
        <h3 className="text-lg font-semibold text-textBrown mb-2">{title}</h3>
        <p className="text-sm text-cardDesc mb-4">{description}</p>
        <Link
          to={`/${link}`}
          className="relative group text-textAccent font-medium"
        >
          {cta} →
          <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full" />
        </Link>
      </div>
    </article>
  );
}
