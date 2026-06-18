import React from 'react';
import MinimalHeader from './components/MinimalHeader';
import MinimalHero from './components/MinimalHero';
import MinimalGrid from './components/MinimalGrid';
import MinimalFooter from './components/MinimalFooter';

export default function App() {
  const [bagCount, setBagCount] = React.useState(0);
  const [notice, setNotice] = React.useState('');

  const showNotice = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 2200);
  };

  const handleAddToBag = (productName: string) => {
    setBagCount((count) => count + 1);
    showNotice(`${productName} added to bag`);
  };

  const handleNewsletterSignup = (email: string) => {
    showNotice(`Thanks. ${email} has been added.`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <MinimalHeader bagCount={bagCount} onNotice={showNotice} />
      <main className="flex-grow">
        <MinimalHero />
        <MinimalGrid onAddToBag={handleAddToBag} />
      </main>
      <MinimalFooter onNewsletterSignup={handleNewsletterSignup} />
      {notice && (
        <div className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 bg-zinc-900 text-white px-5 py-3 text-xs uppercase tracking-widest shadow-2xl">
          {notice}
        </div>
      )}
    </div>
  );
}
