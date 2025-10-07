export default function InstructionsFilter({ categorias, filtroActivo, setFiltroActivo }) {
  return (
    <div className="flex flex-wrap gap-3 mb-8">
      {["Todos", ...categorias].map((cat) => (
        <button
          key={cat}
          onClick={() => setFiltroActivo(cat)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all border
            ${filtroActivo === cat
              ? "bg-primary text-textLight border-primary"
              : "bg-bgLight text-textDark border-bgGray/30 hover:bg-bgGray/20"
            }`}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}
