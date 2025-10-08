import { Link } from 'react-router-dom';
import { navItems } from '@data/navItems.js';
import { socials } from '@data/socials.js';
import { useEffect, useRef, useState } from "react";
import ClearRoundedIcon from '@mui/icons-material/ClearRounded';
import MenuOpenRoundedIcon from '@mui/icons-material/MenuOpenRounded';
import NavList from "@ui/NavList.jsx";
import SocialPill from "@ui/SocialPill.jsx";

export default function Header() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (
        open &&
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        !buttonRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <header className="fixed top-0 w-full bg-bgLight shadow-md z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center py-4 px-6">

        <Link
          to="/"
          className="flex items-center space-x-3"
        >
          <img
            loading="lazy"
            decoding="async"
            alt="Artemisa Logo"
            className="size-14 lg:size-16 rounded-full"
            src="/images/Artemisa.webp"
          />
          <span className="text-xl lg:text-2xl font-bold font-primary text-title">
            ARTEMISA
          </span>
        </Link>

        <nav className="hidden min-[818px]:flex items-center gap-6">
          <NavList sections={navItems} includeCTA />
        </nav>

        {/* Mobile menu button */}
        <button
          ref={buttonRef}
          aria-label="Abrir menú de navegación"
          className="min-[818px]:hidden text-2xl text-textBrown cursor-pointer transition-transform duration-500"
          onClick={() => setOpen(!open)}
        >
          {open ? <ClearRoundedIcon stroke={2} /> : <MenuOpenRoundedIcon stroke={2} />}
        </button>

        {open && (
          <nav
            ref={menuRef}
            className={`fixed top-22 px-6 right-0 h-full min-w-1/2 w-auto bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${open ? "translate-x-0" : "translate-x-full"}`}
          >
            <NavList sections={navItems} includeCTA isMobile />
            <SocialPill
              container="flex gap-4 justify-start text-textDark mt-6 bg-bgDark/30 backdrop-blur-lg mx-auto px-4 py-2 rounded-lg w-fit [&>a:hover]:text-textAccent"
              socials={socials}
            />
          </nav>
        )}
      </div>
    </header>
  );
}
