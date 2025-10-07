import { Outlet, ScrollRestoration } from "react-router-dom";
import Footer from "@layouts/Footer";
import Header from "@layouts/Header";
import ScrollToHash from "@components/ui/ScrollToHash";
import ScrollToTopOnNavigate from "@components/ui/ScrollToTop";

export default function MainLayout() {
  return (
    <>
      <ScrollToTopOnNavigate />
      <ScrollToHash />
      <Header />
      <main className="pt-[var(--header-height,5.5rem)]">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </>
  );
}
