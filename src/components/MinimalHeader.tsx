import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, User, Menu, X } from 'lucide-react';

type MinimalHeaderProps = {
  bagCount: number;
  onNotice: (message: string) => void;
};

const navLinks = [
  { label: 'Women', href: '#women' },
  { label: 'Men', href: '#men' },
  { label: 'Accessories', href: '#accessories' },
  { label: 'Shoes', href: '#shoes' },
  { label: 'New Arrivals', href: '#new-arrivals' },
];

export default function MinimalHeader({ bagCount, onNotice }: MinimalHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = searchTerm.trim();
    if (!query) {
      onNotice('Type a search term first');
      return;
    }
    onNotice(`Showing results for ${query}`);
    setIsSearchOpen(false);
  };

  return (
    <>
      <div id="top" className="bg-zinc-900 text-[#FCFCFC] py-2 text-center text-[11px] uppercase tracking-[0.15em] font-medium">
        Complimentary shipping on all orders over $200
      </div>

      <header className={`sticky top-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between">
            <div className="md:hidden flex-1">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-zinc-600 hover:text-zinc-900 transition-colors"
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              >
                {isMobileMenuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
              </button>
            </div>

            <nav className="hidden md:flex items-center space-x-8 flex-1">
              {navLinks.map((link) => (
                <a key={link.label} href={link.href} className="text-xs uppercase tracking-widest text-zinc-500 hover:text-zinc-900 transition-colors">
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex-shrink-0 text-center">
              <a href="#top" className="font-serif text-2xl tracking-wide text-zinc-900">
                ATELIER
              </a>
            </div>

            <div className="flex items-center justify-end space-x-6 flex-1">
              <button
                onClick={() => setIsSearchOpen((value) => !value)}
                className="text-zinc-500 hover:text-zinc-900 transition-colors"
                aria-label="Search"
              >
                <Search size={18} strokeWidth={1.5} />
              </button>
              <button
                onClick={() => onNotice('Account area is ready')}
                className="hidden md:block text-zinc-500 hover:text-zinc-900 transition-colors"
                aria-label="Account"
              >
                <User size={18} strokeWidth={1.5} />
              </button>
              <button
                onClick={() => onNotice(bagCount ? `${bagCount} item${bagCount > 1 ? 's' : ''} in bag` : 'Your bag is empty')}
                className="text-zinc-500 hover:text-zinc-900 transition-colors relative"
                aria-label="Shopping bag"
              >
                <ShoppingBag size={18} strokeWidth={1.5} />
                <span className="absolute -top-1 -right-2 bg-zinc-900 text-white text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-medium">
                  {bagCount}
                </span>
              </button>
            </div>
          </div>
        </div>

        {isSearchOpen && (
          <form onSubmit={handleSearchSubmit} className="absolute top-full left-0 w-full bg-white border-y border-zinc-100 shadow-xl px-6 md:px-12 py-5">
            <div className="max-w-7xl mx-auto flex items-center gap-4">
              <Search size={18} strokeWidth={1.5} className="text-zinc-400" />
              <input
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                autoFocus
                placeholder="Search dresses, tailoring, accessories"
                className="w-full bg-transparent outline-none text-sm text-zinc-900 placeholder:text-zinc-400"
              />
              <button className="text-[10px] uppercase tracking-widest font-semibold text-zinc-900 border-b border-zinc-900 pb-1">
                Search
              </button>
            </div>
          </form>
        )}

        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-zinc-100 shadow-xl overflow-hidden animate-in slide-in-from-top-4 duration-300">
            <div className="px-6 py-8 flex flex-col space-y-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm uppercase tracking-widest text-zinc-800 hover:text-zinc-500 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
