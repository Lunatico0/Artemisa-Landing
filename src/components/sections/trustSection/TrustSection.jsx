import { whyChooseUs } from '@data/whyChooseUs.js';
import TrustCard from './TrustCard.jsx';

export default function TrustSection() {
  return (
    <section
      id="trust"
      className="py-16 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-bold text-center text-textBrown mb-12">
          ¿Por qué elegir <span className="text-textAccent">Artemisa</span>?
        </h2>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {
            whyChooseUs.map((item, index) => {
              return (
                <TrustCard
                  key={index}
                  icon={item.icon}
                  title={item.title}
                  description={item.description}
                />
              )
            })
          }
        </div>
      </div>
    </section>
  );
}
