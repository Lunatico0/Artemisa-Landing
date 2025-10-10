import { Link } from "react-router-dom";

const CTAButton = ({
  as = "a",
  background = "bg-accent",
  className = "",
  content,
  hover = "hover:bg-accent/80",
  href,
  Icon,
  padding = "px-6 py-3",
  rel = "noopener noreferrer",
  size = "medium",
  target = "_blank",
  text = "text-textLight",
}) => {
  const commonClasses = `
    gap-2 rounded-full font-primary transition-all duration-200 ease-in-out ${padding} ${background} ${hover} ${text} ${as !== 'pill' ? 'btn-shadow' : 'pill-shadow'}  cursor-pointer ${className}
  `;

  if (as === "Link") {
    return (
      <Link to={href} className={commonClasses}>
        {Icon && <Icon fontSize={size} aria-hidden="true" />}
        <span>{content}</span>
      </Link>
    );
  }

  if (as === "pill") {
    return (
      <p className={commonClasses}>
        {Icon && <Icon fontSize={size} aria-hidden="true" />}
        <span>{content}</span>
      </p>
    );
  }

  if (as === "submit") {
    return (
      <button type={as} className={commonClasses}>
        {Icon && <Icon fontSize={size} aria-hidden="true" />}
        <span>{content}</span>
      </button>
    );
  }

  return (
    <a href={href} rel={rel} target={target} className={commonClasses}>
      {Icon && <Icon fontSize={size} aria-hidden="true" />}
      <span>{content}</span>
    </a>
  );
};

export default CTAButton;
