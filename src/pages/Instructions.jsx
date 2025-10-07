import { useState } from "react";
import { instructionsData } from "@data/instructionsData";
import InstructionCard from "@components/instructions/InstructionCard.jsx";
import InstructionsFilter from "@components/instructions/InstructionsFilter.jsx";

export default function InstructivosList() {
  const categorias = [...new Set(instructionsData.map((i) => i.category))];
  const [filtroActivo, setFiltroActivo] = useState("Todos");

  const filtrados =
    filtroActivo === "Todos"
      ? instructionsData
      : instructionsData.filter((i) => i.category === filtroActivo);

  return (
    <section
      className="max-w-5xl mx-auto px-4 py-12"
    >
      <h2 className="text-2xl font-bold text-textDark mb-6">Instructivos</h2>

      <InstructionsFilter
        categorias={categorias}
        filtroActivo={filtroActivo}
        setFiltroActivo={setFiltroActivo}
      />

      <div className="space-y-6">
        {filtrados.map((item) => (
          <InstructionCard key={item.id} {...item} />
        ))}
      </div>
    </section>
  );
}
