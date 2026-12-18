import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems, profile } from '@/data/portfolio';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
        <header className="fixed inset-x-0 top-3 z-50 px-3 text-white md:top-5 md:px-8">
        <div className="mx-auto flex h-14 max-w-[86rem] items-center justify-between rounded-full bg-ink pl-6 pr-2 md:pr-7">
          <a href="#top" className="py-2 text-lg font-semibold" onClick={() => setIsOpen(false)}>
            {profile.name}
          </a>

          <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="py-2 text-white/75 transition-colors hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/15 md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {isOpen && (
          <nav id="mobile-menu" aria-label="Main" className="mt-2 rounded-3xl bg-ink p-3 md:hidden">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block rounded-2xl px-4 py-3 text-xl font-semibold hover:bg-white/15"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>
    </>
  );
};
