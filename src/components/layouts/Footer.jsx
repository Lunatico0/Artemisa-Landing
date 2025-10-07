import { Link } from 'react-router-dom';
import { navItems } from '@data/navItems.js';
import { socials } from '@data/socials.js';
import Copiright from '@ui/Copyright.jsx';
import NavList from '@ui/NavList.jsx';
import SocialPill from '@ui/SocialPill.jsx';

const Footer = () => {
  return (
    <footer className="bg-bgDark text-textLight py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col min-[818px]:flex-row md:justify-between items-center gap-8">

        <Link
          to="/"
          className="flex flex-col items-center justify-center md:justify-start gap-3 text-nowrap"
        >
          <img
            loading='lazy'
            decoding='async'
            src="/images/Artemisa.webp"
            alt="Artemisa Logo"
            className="rounded-full size-14 lg:size-16"
          />

          <h3 className="font-bold text-nowrap text-sm md:text-lg text-primary">
            ARTEMISA PVC
          </h3>
          <p className="text-sm text-details">Revestimientos que inspiran.</p>
        </Link>

        <nav className="flex items-center gap-6">
          <NavList sections={navItems} textColor="text-textLight" />
        </nav>

        <SocialPill
          container="flex gap-4 justify-center [&>a:hover]:text-primary"
          socials={socials}
        />
      </div>

      <div className="border-t w-2/3 mx-auto my-8" />

      <Copiright company='artemisa-pvc.com' />
    </footer>
  )
}

export default Footer

/**
 * Alternativa al logo del footer
 * <div className="flex items-center gap-3 justify-center md:justify-start">
 *    <img src="/ARTEMISA.png" alt="Artemisa PVC" className="rounded-full size-10" />
 * <div>
 * <h3 className="font-bold text-nowrap text-sm md:text-lg text-primary">ARTEMISA PVC</h3>
 * <p className="text-sm text-details">Revestimientos que inspiran.</p>
 * </div>
 */
