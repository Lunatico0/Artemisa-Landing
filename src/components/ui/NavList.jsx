import { Link, useLocation } from "react-router-dom";
import CTAButton from "./CTAButton.jsx";

const NavList = ({ sections, textColor = 'text-textBrown', includeCTA = false }) => {
  const { pathname } = useLocation();
  const itemsToMap = includeCTA ? sections.slice(0, -1) : sections;
  const ctaItem = includeCTA ? sections[sections.length - 1] : null;
  return (
    <ul className={`flex min-[818px]:flex-row gap-2 lg:gap-4 xl:py-2 flex-col py-4 items-center justify-center text-nowrap font-semibold max-[818px]:text-base text-sm lg:text-base`}>
      {itemsToMap.map((item, index) => {
        const isHomePage = pathname === '/';
        const targetPath = isHomePage ? `#${item.id}` : `/#${item.id}`;

        return (
          <li key={index} className='flex items-center justify-center'>
            <Link
              to={targetPath}
              className={`relative group ${textColor}`}
            >
              {item.label}
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full" />
            </Link>
          </li>
        );
      })}

      {includeCTA && ctaItem && (
        <li className='mt-8 min-[818px]:mt-0'>
          <CTAButton
            content="Contactanos"
            href="/#cta"
            padding="px-4 py-2"
            text="text-textLight"
            rel="noopener noreferrer"
            target="_self"
          />
        </li>
      )}
    </ul>
  );
};

export default NavList;
