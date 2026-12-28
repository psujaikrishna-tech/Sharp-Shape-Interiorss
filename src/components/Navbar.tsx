import { useState, useEffect } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS } from '../data/business';

const NAV_LINKS = [
  { label: 'Client Works', href: '#works' },
  { label: 'Services', href: '#services' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8E4DC] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#top"
          className="font-serif text-lg font-semibold tracking-[-0.01em] text-[#1C1C1C] whitespace-nowrap shrink-0 sm:text-xl"
        >
          {BUSINESS.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium text-[#5C5852] transition-colors duration-150 hover:text-[#1C1C1C] whitespace-nowrap shrink-0"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#C5A059] transition-transform duration-200 ease-out group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={BUSINESS.phoneHref}
            className="hidden items-center gap-2 rounded-sm bg-[#C5A059] px-4 py-2.5 text-sm font-semibold text-[#1C1C1C] transition-colors duration-150 hover:bg-[#B48E46] whitespace-nowrap shrink-0 sm:inline-flex"
          >
            <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Call {BUSINESS.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#E8E4DC] text-[#1C1C1C] transition-colors duration-150 hover:bg-[#F9F8F6] lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-[#E8E4DC] bg-white px-5 pb-6 pt-4 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-[#E8E4DC] py-3.5 text-base font-medium text-[#1C1C1C] transition-colors duration-150 hover:text-[#8C6A2A]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={BUSINESS.phoneHref}
            onClick={() => setMenuOpen(false)}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-sm bg-[#C5A059] px-5 py-3 text-sm font-semibold text-[#1C1C1C] transition-colors duration-150 hover:bg-[#B48E46]"
          >
            <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Call {BUSINESS.phoneDisplay}</span>
          </a>
        </div>
      )}
    </header>
  );
}
