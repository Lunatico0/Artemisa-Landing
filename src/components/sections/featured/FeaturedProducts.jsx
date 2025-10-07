import { featuredProducts } from "@data/featured";
import ProductCard from "@sections/featured/ProductCard";

export default function FeaturedProducts() {
  return (
    <section
      id="featured"
      className="py-16 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-textBrown mb-12">
          Nuestros <span className="text-textAccent">Productos Destacados</span>
        </h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product, index) => {
            return (
              <ProductCard
                key={index}
                title={product.title}
                description={product.description}
                cta={product.cta}
                image={product.image}
                alt={product.alt}
                link={product.link}
              />
            )
          })
          }
        </div>
      </div>
    </section>
  );
}
