import { faqs } from "@data/faqs.js";
import { useState } from "react";
import AddRoundedIcon from '@mui/icons-material/AddRounded';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="py-16 scroll-mt-20"
    >
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-2xl font-bold text-center text-title mb-12">
          Preguntas Frecuentes
        </h2>

        <div className="space-y-4">
          {faqs.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex justify-between items-center px-6 py-4 text-left focus:outline-none cursor-pointer"
              >
                <span className="font-medium text-title">{item.question}</span>
                <span
                  className={`transform transition-transform duration-300 ${openIndex === index && "rotate-45 text-textAccent"}`}
                >
                  <AddRoundedIcon className="text-textAccent" />
                </span>
              </button>

              {openIndex === index && (
                <div className="px-6 pb-4 text-cardDesc text-sm leading-relaxed">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
