import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Menu, X } from 'lucide-react';
import { pages, getPage } from '@/pages';

interface LayoutProps {
  path: string;
  onNavigate: (path: string) => void;
  children: React.ReactNode;
}

export default function Layout({ path, onNavigate, children }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const current = getPage(path) ?? pages[0];
  const prev = pages[current.index - 2];
  const next = pages[current.index];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMenuOpen(false);
  }, [path]);

  const navLinkClasses = (active: boolean) =>
    `rounded-md px-3 py-1.5 text-sm transition-colors duration-150 ${
      active
        ? 'bg-sage-500 font-semibold text-white'
        : 'font-medium text-charcoal-soft hover:bg-sage-100 hover:text-charcoal'
    }`;

  const handleNavigate = (target: string) => {
    onNavigate(target);
  };

  return (
    <div className="flex min-h-screen flex-col bg-cream-100">
      <header className="sticky top-0 z-20 border-b border-sage-200 bg-cream-100/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <button
            onClick={() => handleNavigate('/')}
            className="flex items-center gap-2 text-left transition-opacity hover:opacity-80"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sage-500 font-serif text-sm font-bold text-white">
              DST
            </span>
            <span className="hidden font-serif text-lg font-semibold text-charcoal sm:block">
              Dynamic Systems Theory
            </span>
          </button>

          <nav className="hidden items-center gap-0.5 lg:flex">
            {pages.map((page) => (
              <button
                key={page.path}
                onClick={() => handleNavigate(page.path)}
                className={navLinkClasses(page.path === path)}
              >
                {page.navLabel}
              </button>
            ))}
          </nav>

          <button
            className="rounded-md border border-sage-200 p-2 text-charcoal hover:bg-sage-100 lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-sage-200 bg-cream-100 px-4 pb-4 pt-2 lg:hidden">
            <div className="grid gap-1">
              {pages.map((page) => (
                <button
                  key={page.path}
                  onClick={() => handleNavigate(page.path)}
                  className={`${navLinkClasses(page.path === path)} text-left`}
                >
                  <span className="mr-2 text-xs text-charcoal-soft">{page.index}.</span>
                  {page.navLabel}
                </button>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-12">
        <div className="mx-auto max-w-4xl">{children}</div>
      </main>

      <footer className="mt-auto border-t border-sage-200 bg-cream-200">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-6 sm:px-6">
          {prev ? (
            <button
              onClick={() => handleNavigate(prev.path)}
              className="group flex items-center gap-2 rounded-lg border border-sage-200 bg-cream-50 px-4 py-2.5 text-sm font-medium text-charcoal transition-colors hover:border-sage-300 hover:bg-sage-50"
            >
              <ChevronLeft size={16} className="text-sage-500 transition-transform group-hover:-translate-x-0.5" />
              <span className="text-left">
                <span className="block text-xs text-charcoal-soft">Previous</span>
                {prev.navLabel}
              </span>
            </button>
          ) : (
            <span />
          )}
          <span className="hidden text-sm text-charcoal-soft sm:block">
            Page {current.index} of {pages.length}
          </span>
          {next ? (
            <button
              onClick={() => handleNavigate(next.path)}
              className="group flex items-center gap-2 rounded-lg border border-sage-200 bg-cream-50 px-4 py-2.5 text-sm font-medium text-charcoal transition-colors hover:border-sage-300 hover:bg-sage-50"
            >
              <span className="text-right">
                <span className="block text-xs text-charcoal-soft">Next</span>
                {next.navLabel}
              </span>
              <ChevronRight size={16} className="text-sage-500 transition-transform group-hover:translate-x-0.5" />
            </button>
          ) : (
            <span />
          )}
        </div>
      </footer>
    </div>
  );
}
