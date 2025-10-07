import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

export default function ScrollToHash() {
  const { hash, pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (hash && navigationType !== 'POP') {
      const timer = setTimeout(() => {
        const id = hash.substring(1);
        const element = document.getElementById(id);

        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);

      return () => clearTimeout(timer);
    }
  }, [pathname, hash, navigationType]);
  return null;
}
