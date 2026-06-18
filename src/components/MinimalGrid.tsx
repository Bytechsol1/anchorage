import React, { useState } from 'react';

const products = [
  {
    id: 1,
    name: 'Sleeveless Boho Maxi Dress',
    price: 44.99,
    category: 'Dresses',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=600',
    tag: 'New',
  },
  {
    id: 2,
    name: 'Classic Linen Shirt',
    price: 59.99,
    category: 'Tops',
    image: 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&q=80&w=600',
    tag: '',
  },
  {
    id: 3,
    name: 'Structured Midi Scarf',
    price: 89.0,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&q=80&w=600',
    tag: 'Best Seller',
  },
  {
    id: 4,
    name: 'Monochrome Crew-Neck',
    price: 34.0,
    category: 'Essentials',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=600',
    tag: '',
  },
  {
    id: 5,
    name: 'Tailored Wide-Leg Trousers',
    price: 110.0,
    category: 'Bottoms',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=700',
    tag: 'Pre-order',
  },
  {
    id: 6,
    name: 'Ribbed Knit Cashmere Sweater',
    price: 145.0,
    category: 'Knitwear',
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=600',
    tag: '',
  },
];

const collectionTiles = [
  {
    id: 'women',
    title: 'Women',
    label: 'Soft tailoring',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=900',
  },
  {
    id: 'men',
    title: 'Men',
    label: 'Modern suiting',
    image: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&q=80&w=900',
  },
  {
    id: 'accessories',
    title: 'Accessories',
    label: 'Quiet finishing pieces',
    image: 'https://images.unsplash.com/photo-1612902456551-333ac5afa26e?auto=format&fit=crop&q=80&w=900',
  },
];

type MinimalGridProps = {
  onAddToBag: (productName: string) => void;
};

export default function MinimalGrid({ onAddToBag }: MinimalGridProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <>
      <section id="new-arrivals" className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-md">
            <h2 className="text-3xl font-serif text-zinc-900 mb-4 tracking-tight">The Essentials Edit</h2>
            <p className="text-zinc-500 text-sm font-light leading-relaxed">
              A curated selection of timeless silhouettes designed to form the foundation of an elegant wardrobe.
            </p>
          </div>
          <div className="mt-6 md:mt-0 pb-1">
            <a href="#collections" className="uppercase text-xs font-semibold tracking-widest text-zinc-900 border-b border-zinc-900 pb-1 hover:text-zinc-500 hover:border-zinc-500 transition-colors">
              View All
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {products.map((product, idx) => (
            <div
              key={product.id}
              className="group flex flex-col relative"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <div className="relative aspect-[3/4] overflow-hidden mb-6 bg-zinc-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover object-center transition-transform duration-[10s] ease-out group-hover:scale-110 opacity-95"
                />

                {product.tag && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur text-zinc-900 text-[10px] uppercase font-semibold tracking-widest px-3 py-1.5 shadow-sm">
                      {product.tag}
                    </span>
                  </div>
                )}

                <div className={`absolute inset-x-0 bottom-0 p-4 transition-all duration-300 ease-out flex justify-center ${hoveredIdx === idx ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
                  <button
                    onClick={() => onAddToBag(product.name)}
                    className="bg-zinc-900/95 backdrop-blur-sm shadow-md text-white px-6 py-3 font-medium text-xs uppercase tracking-widest w-full hover:bg-zinc-800 transition-colors"
                  >
                    Add to Bag
                  </button>
                </div>
              </div>

              <div className="flex flex-col flex-grow items-center text-center px-2">
                <span className="text-[10px] text-zinc-400 uppercase tracking-widest mb-2 font-medium">
                  {product.category}
                </span>
                <h3 className="text-sm font-medium text-zinc-800 mb-2 font-serif tracking-wide">
                  {product.name}
                </h3>
                <div className="text-xs text-zinc-600 font-light mt-auto">
                  ${product.price.toFixed(2)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="collections" className="bg-zinc-950 text-white py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[0.75fr_1.25fr] gap-12 items-end mb-12">
            <div>
              <span className="text-white/50 uppercase tracking-[0.25em] text-[10px] font-semibold">Curated Departments</span>
              <h2 className="font-serif text-3xl md:text-5xl mt-4 leading-tight">Built around the pieces people actually reach for.</h2>
            </div>
            <p className="text-white/60 text-sm font-light leading-relaxed max-w-xl lg:ml-auto">
              Clean layers, sharp footwear, and considered accessories give the homepage more depth while keeping the quiet atelier mood.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {collectionTiles.map((tile) => (
              <a key={tile.id} id={tile.id} href="#new-arrivals" className="group relative aspect-[4/5] overflow-hidden bg-zinc-800">
                <img src={tile.image} alt={tile.title} className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-95" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="text-white/70 text-[10px] uppercase tracking-widest">{tile.label}</span>
                  <h3 className="font-serif text-3xl mt-2">{tile.title}</h3>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="shoes" className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="relative aspect-[5/4] overflow-hidden bg-zinc-100">
            <img
              src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=1200"
              alt="Minimal leather shoes"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="max-w-lg lg:pl-4">
            <span className="text-zinc-400 uppercase tracking-[0.25em] text-[10px] font-semibold">Footwear Focus</span>
            <h2 className="font-serif text-3xl md:text-5xl text-zinc-900 mt-4 mb-6 leading-tight">A sharper finish for every uniform.</h2>
            <p className="text-zinc-500 text-sm font-light leading-relaxed mb-8">
              Polished leather, low-profile soles, and neutral tones make the new shoe edit easy to pair with dresses, suiting, and weekend layers.
            </p>
            <a href="#new-arrivals" className="inline-flex items-center uppercase text-xs tracking-widest font-semibold text-zinc-900 border-b border-zinc-900 pb-1 hover:text-zinc-500 hover:border-zinc-500 transition-colors">
              Shop Shoes
            </a>
          </div>
        </div>
      </section>

      <section id="journal" className="bg-[#f4f1ec] py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 items-center">
            <div>
              <span className="text-zinc-500 uppercase tracking-[0.25em] text-[10px] font-semibold">Atelier Journal</span>
              <h2 className="font-serif text-3xl md:text-5xl text-zinc-900 mt-4 mb-6 leading-tight">How to build a capsule that still feels personal.</h2>
              <p className="text-zinc-600 text-sm font-light leading-relaxed mb-8 max-w-xl">
                Pair restrained shapes with one tactile detail: a structured scarf, soft knit, or clean leather accessory. The result stays minimal without feeling flat.
              </p>
              <a href="#footer" className="inline-flex items-center uppercase text-xs tracking-widest font-semibold text-zinc-900 border-b border-zinc-900 pb-1 hover:text-zinc-500 hover:border-zinc-500 transition-colors">
                Read More
              </a>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&q=80&w=700"
                alt="Editorial fashion detail"
                className="aspect-[3/4] w-full object-cover mt-10"
              />
              <img
                src="https://images.unsplash.com/photo-1550614000-4895a10e1bfd?auto=format&fit=crop&q=80&w=700"
                alt="Neutral wardrobe styling"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
