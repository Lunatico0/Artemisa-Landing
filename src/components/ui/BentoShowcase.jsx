export default function BentoShowcase({ images = [], logoUrl = "/images/Artemisa.webp" }) {
  const filledImages = [...images, ...Array(4 - images.length)].slice(0, 4);
  return (
    <section className="mx-auto">
      <div className="grid md:grid-cols-5 md:grid-rows-3 grid-cols-9 grid-rows-7 gap-2 md:gap-4 md:aspect-[3/2]">

        <div className="col-span-5 row-span-3 md:col-span-3 md:row-span-1 overflow-hidden rounded-2xl">
          {filledImages[0] ? (
            <img
              loading="lazy"
              decoding="async"
              src={filledImages[0]}
              alt="Revestimiento pared (16/9)"
              className="bg-bgGray w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="bg-bgGray w-full h-full" />
          )}

        </div>

        <div className="col-span-4 row-span-4 md:col-span-2 md:row-span-2 overflow-hidden rounded-2xl">
          {filledImages[1] ? (
            <img
              loading="lazy"
              decoding="async"
              src={filledImages[1]}
              alt="Pisos PVC (9/16)"
              className="bg-bgGray w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="bg-bgGray w-full h-full" />
          )}
        </div>
        <div className="col-span-4 row-span-4 md:col-span-2 md:row-span-2 overflow-hidden rounded-2xl">
          {filledImages[2] ? (
            <img
              loading="lazy"
              decoding="async"
              src={filledImages[2]}
              alt="Cielorraso PVC (9/16)"
              className="bg-bgGray w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="bg-bgGray w-full h-full" />
          )}
        </div>

        <div className="col-span-1 row-span-1 flex items-center justify-center bg-gray-100 rounded-2xl shadow-inner aspect-square m-auto">
          <img
            loading="lazy"
            decoding="async"
            src={logoUrl}
            alt="Logo de la marca"
            className="w-full h-full object-contain md:p-4"
          />
        </div>

        <div className="col-span-5 row-span-3 md:col-span-3 md:row-span-1 overflow-hidden rounded-2xl">
          {filledImages[3] ? (
            <img
              loading="lazy"
              decoding="async"
              src={filledImages[3]}
              alt="Revestimiento Acanalado (16/9)"
              className="bg-bgGray w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="bg-bgGray w-full h-full" />
          )}
        </div>

      </div>
    </section>
  );
}
