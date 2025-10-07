import LogoDobleP from '@ui/LogoDobleP.jsx'

const Copyright = ({ company }) => {
  const year = new Date().getFullYear()

  return (
    <section className="text-center mt-6 text-xs text-details">
      <p className="flex flex-wrap justify-center items-center gap-1 text-pretty">
        © {year}
        <span className="font-semibold text-accent">{company}
          <span className='text-details'>.</span>
        </span>
        Todos los derechos reservados. Hecho por
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://pittanapatricio.vercel.app"
          className="inline-flex items-center gap-1 text-primary font-semibold hover:underline"
        >
          Patricio Pittana
          <LogoDobleP className="size-4 opacity-80" />
        </a>
      </p>
    </section>
  )
}

export default Copyright
