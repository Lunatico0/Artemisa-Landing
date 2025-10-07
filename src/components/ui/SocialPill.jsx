const SocialPill = ({ socials, container }) => {
  const icons = socials ? socials.map(social => social.icon) : null;
  const href = socials ? socials.map(social => social.url) : '#';

  return (
    <div className={container}>
      {
        icons && icons.map((Icon, index) => (
          <a
            key={index}
            href={href[index]}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors"
            aria-label={socials[index].name}
          >
            <Icon className="size-6" />
          </a>
        ))
      }
    </div>
  )
}

export default SocialPill
