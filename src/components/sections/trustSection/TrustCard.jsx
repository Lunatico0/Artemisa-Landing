const TrustCard = ({ icon: Icon, title, description }) => {
  return (
    <article className="flex flex-col items-center text-center">
      <div className='flex items-center justify-center rounded-full size-16 bg-accent/20 p-4 mb-6'>
        <Icon
          className="w-16 h-16 text-textAccent"
          aria-hidden="true"
          fontSize={"large"}
        />
      </div>
      <h3 className="text-lg font-semibold text-title mb-2">
        {title}
      </h3>
      <p className="text-cardDesc text-sm leading-relaxed text-balance max-w-prose">
        {description}
      </p>
    </article>
  )
}

export default TrustCard
