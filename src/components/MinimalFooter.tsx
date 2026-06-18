import React from 'react';

type MinimalFooterProps = {
  onNewsletterSignup: (email: string) => void;
};

export default function MinimalFooter({ onNewsletterSignup }: MinimalFooterProps) {
  const [email, setEmail] = React.useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedEmail = email.trim();
    if (!normalizedEmail) return;
    onNewsletterSignup(normalizedEmail);
    setEmail('');
  };

  return (
    <footer id="footer" className="bg-white border-t border-zinc-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-24 mb-20">
          <div className="md:col-span-1">
            <h2 className="font-serif text-2xl tracking-wide text-zinc-900 mb-6">
              ATELIER
            </h2>
            <p className="text-zinc-500 text-xs font-light leading-relaxed max-w-xs mb-8">
              Elevating the everyday through mindful design, exceptional quality, and an unwavering commitment to responsible sourcing.
            </p>
          </div>

          <div>
            <h3 className="text-[10px] uppercase tracking-widest font-semibold text-zinc-900 mb-6">Shop</h3>
            <ul className="space-y-4">
              {[
                ['New Arrivals', '#new-arrivals'],
                ['Womenswear', '#women'],
                ['Menswear', '#men'],
                ['Accessories', '#accessories'],
                ['Shoes', '#shoes'],
              ].map(([link, href]) => (
                <li key={link}>
                  <a href={href} className="text-xs text-zinc-500 hover:text-zinc-900 transition-colors font-light">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] uppercase tracking-widest font-semibold text-zinc-900 mb-6">Explore</h3>
            <ul className="space-y-4">
              {[
                ['About Us', '#collections'],
                ['Sustainability', '#journal'],
                ['Journal', '#journal'],
                ['Stores', '#footer'],
                ['Careers', '#footer'],
              ].map(([link, href]) => (
                <li key={link}>
                  <a href={href} className="text-xs text-zinc-500 hover:text-zinc-900 transition-colors font-light">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] uppercase tracking-widest font-semibold text-zinc-900 mb-6">Newsletter</h3>
            <p className="text-zinc-500 text-xs font-light leading-relaxed mb-6">
              Subscribe to receive updates, access to exclusive deals, and more.
            </p>
            <form onSubmit={handleSubmit} className="flex border-b border-zinc-200 focus-within:border-zinc-900 transition-colors pb-2 group">
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email address"
                required
                className="bg-transparent w-full outline-none text-xs text-zinc-900 placeholder:text-zinc-400 font-light"
              />
              <button className="text-[10px] uppercase tracking-widest font-semibold text-zinc-400 group-focus-within:text-zinc-900 hover:text-zinc-900 transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-[10px] font-light text-zinc-400 pt-8 border-t border-zinc-100">
          <p>&copy; {new Date().getFullYear()} Atelier. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#footer" className="hover:text-zinc-900 transition-colors">Privacy Policy</a>
            <a href="#footer" className="hover:text-zinc-900 transition-colors">Terms of Service</a>
            <a href="#footer" className="hover:text-zinc-900 transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
