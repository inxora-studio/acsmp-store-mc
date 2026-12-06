import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { LEGAL_LINKS } from "../lib/siteInfo";

// Shell sederhana untuk halaman legal: judul + isi (gaya .guide-prose) + tautan antar halaman.
const LegalPage = ({ title, children }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    const previous = document.title;
    document.title = `${title} | AmazingCraft Store`;
    return () => {
      document.title = previous;
    };
  }, [title]);

  return (
    <div className="min-h-screen bg-black py-12 md:py-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-8">{title}</h1>

        <article className="guide-prose">{children}</article>

        <nav
          aria-label="Halaman informasi"
          className="mt-12 pt-6 border-t border-white/10 flex flex-wrap gap-x-6 gap-y-2 text-sm"
        >
          {LEGAL_LINKS.filter((link) => link.path !== pathname).map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-bone-muted hover:text-arcane transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default LegalPage;
