import React, { useState } from 'react';
import { ShieldCheck, Lock, Sparkles, Wallet, MapPin, Search } from 'lucide-react';
import { BinanceBookingModal } from './BinanceBookingModal';
import { ReviewsSection } from './ReviewsSection';

type PropertyCategory =
  | 'All'
  | 'Apartments'
  | 'Land'
  | 'Built Houses'
  | 'Hotels For Sale'
  | '7-Star Hotel Booking';

interface PropertyListing {
  id: string;
  category: Exclude<PropertyCategory, 'All'>;
  title: string;
  location: string;
  specs: string;
  priceLabel: string;
  depositUsdt: number;
  image: string;
  badge: string;
}

const listings: PropertyListing[] = [
  {
    id: 'APT-101',
    category: 'Apartments',
    title: 'Colonnade Waterfront Sky Apartment',
    location: '+Colonia Waterfront · Praxis I',
    specs: '3 Bed · 240 m² · Private Terrace · 24/7 Biometric Security',
    priceLabel: '$680,000',
    depositUsdt: 2500,
    image: '/images/gallery-moat-villa.jpg',
    badge: 'ELITE APARTMENT',
  },
  {
    id: 'APT-204',
    category: 'Apartments',
    title: 'Agora Travertine Penthouse Residence',
    location: 'Central Agora · Praxis I',
    specs: '4 Bed · 360 m² · Sea View · Private Elevator',
    priceLabel: '$1,150,000',
    depositUsdt: 3500,
    image: '/images/gallery-great-room.jpg',
    badge: 'ELITE APARTMENT',
  },
  {
    id: 'LAND-A04',
    category: 'Land',
    title: 'Coastal Waterfront Plot A-04',
    location: 'Waterfront Promenade · +Colonia',
    specs: '460 m² · Oceanfront Zoning · Ready Late 2027',
    priceLabel: '$390,000',
    depositUsdt: 3500,
    image: '/images/res-dune.jpg',
    badge: 'PRIME LAND',
  },
  {
    id: 'HSE-302',
    category: 'Built Houses',
    title: 'Turnkey Cantilevered Oceanfront Villa',
    location: 'Cypress Gardens · Praxis I',
    specs: '5 Bed · 510 m² · Infinity Pool · Olive Grove',
    priceLabel: '$1,850,000',
    depositUsdt: 5000,
    image: '/images/gallery-stepping-stones.jpg',
    badge: 'BUILT HOUSE',
  },
  {
    id: 'HTL-SALE-1',
    category: 'Hotels For Sale',
    title: 'The Sovereign Cliffside Boutique Hotel',
    location: 'South Beachfront · +Colonia',
    specs: '28 Suites · Infinity Pool · Private Beach Club · Full Ownership',
    priceLabel: '$14,500,000',
    depositUsdt: 10000,
    image: '/images/gallery-7star-resort.jpg',
    badge: 'HOTEL FOR SALE',
  },
  {
    id: 'HTL-7STAR',
    category: '7-Star Hotel Booking',
    title: 'The Eternal City 7-Star Royal Suite',
    location: 'Praxis Sovereign Resort · Waterfront',
    specs: '7-Star Concierge · Private Spa & Pool · Chauffeur & High Security',
    priceLabel: '$2,200 / Night',
    depositUsdt: 2200,
    image: '/images/gallery-ocean-pavilion.jpg',
    badge: '7-STAR HOTEL',
  },
];

const categories: PropertyCategory[] = [
  'All',
  'Apartments',
  'Land',
  'Built Houses',
  'Hotels For Sale',
  '7-Star Hotel Booking',
];

export const RealEstateBookingsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<PropertyCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeListing, setActiveListing] = useState<PropertyListing | null>(null);

  const visibleListings = listings.filter((item) => {
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q) ||
      item.specs.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <section id="bookings" className="border-t border-[#dedfe0] bg-[#fafbfb] px-[4.5%] py-24">
      {/* Positioning Header */}
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <div className="eyebrow">
            2027 ANNOUNCED WORLDWIDE · MULTI-BILLIONAIRES ELITE PARADISE · WORLD NO. 1 NEOSTATE
          </div>
          <h2 className="section-heading mt-3 text-3xl sm:text-4xl">
            0% TAX. SUPERYACHTS. CASINOS. PRIVATE BANKS.
          </h2>
          <p className="mt-4 max-w-2xl font-serif-garamond text-2xl leading-snug text-[#17191a]">
            Announced worldwide for 2027: an elite paradise for multi-billionaires, sovereign investors, and decisive principals—featuring 0% tax, superyacht marinas, private casinos, and global private banks in the world&apos;s safest, high-security sanctuary.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:col-span-5">
          {[
            { icon: Sparkles, label: '0% Tax · Elite Paradise (2027)' },
            { icon: ShieldCheck, label: 'Superyachts, Casinos & Banks' },
            { icon: Wallet, label: 'Binance Pay & USDT Bookings' },
            { icon: Lock, label: 'High Security · Encrypted Data' },
          ].map((pill) => {
            const Icon = pill.icon;
            return (
              <div
                key={pill.label}
                className="flex items-center gap-2.5 border border-[#dedfe0] bg-white px-3.5 py-3 text-xs text-[#17191a]"
              >
                <Icon className="h-4 w-4 shrink-0 text-[#17191a]" />
                <span>{pill.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Sales Psychology & Hookful Early-Mover Policy Banner */}
      <div className="mt-8 border border-[#17191a] bg-white p-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="max-w-3xl">
            <div className="font-mono-chivo text-[10px] uppercase tracking-[0.2em] text-[#17191a]">
              PHASE I ALLOCATION POLICY · EARLY-MOVER ADVANTAGE
            </div>
            <p className="mt-1.5 font-serif-garamond text-xl text-[#17191a]">
              Waiting until 2027 costs millions in coastal appreciation. Investors who delay lose prime waterfront equity—lock your asset today with a 100% escrow-credited Binance Pay hold.
            </p>
          </div>
          <a
            href="/agreement"
            className="shrink-0 border border-[#17191a] px-4 py-2.5 font-mono-chivo text-[10px] uppercase tracking-[0.16em] text-[#17191a] hover:bg-[#17191a] hover:text-white"
          >
            Read Escrow Policy →
          </a>
        </div>
      </div>

      {/* Discovery Search & Category Filter Buttons */}
      <div className="mt-10 flex flex-col justify-between gap-4 border-b border-[#dedfe0] pb-6 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`border px-4 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'border-[#17191a] bg-[#17191a] text-white'
                  : 'border-[#dedfe0] bg-white text-[#565b5e] hover:border-[#17191a] hover:text-[#17191a]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#565b5e]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search apartments, land, 7-star..."
            className="w-full border border-[#dedfe0] bg-white py-2 pl-9 pr-3 text-xs text-[#17191a] placeholder-[#777a7c] focus:border-[#17191a] focus:outline-none"
          />
        </div>
      </div>

      {/* High-Resolution Listings Grid */}
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleListings.map((item) => (
          <div
            key={item.id}
            className="group flex flex-col justify-between border border-[#dedfe0] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div>
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 bg-[#17191a]/90 px-2.5 py-1 font-mono-chivo text-[10px] uppercase tracking-wider text-white">
                  {item.badge}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-1.5 font-mono-chivo text-[10px] uppercase tracking-wider text-[#777a7c]">
                  <MapPin className="h-3 w-3" />
                  <span>{item.location}</span>
                </div>
                <h3 className="mt-2 font-serif-garamond text-2xl text-[#17191a]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#565b5e]">{item.specs}</p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#dedfe0] px-6 py-4">
              <div>
                <div className="font-mono-chivo text-[10px] uppercase text-[#777a7c]">
                  {item.priceLabel} · Lock: {item.depositUsdt.toLocaleString()} USDT
                </div>
                <div className="font-serif-garamond text-xl text-[#17191a]">{item.priceLabel}</div>
              </div>

              <button
                type="button"
                onClick={() => setActiveListing(item)}
                className="group/btn inline-flex items-center gap-2.5 bg-[#17191a] px-5 py-3 font-mono-chivo text-[10px] uppercase tracking-[0.16em] text-white shadow-sm transition-all duration-300 hover:bg-[#000000] hover:shadow-md cursor-pointer"
              >
                <Wallet className="h-3.5 w-3.5 text-[#F0B90B] transition-transform duration-300 group-hover/btn:scale-110" />
                <span>Reserve Now</span>
                <span className="transition-transform duration-300 group-hover/btn:translate-x-0.5">→</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <ReviewsSection />

      {activeListing && (
        <BinanceBookingModal
          open={Boolean(activeListing)}
          onClose={() => setActiveListing(null)}
          plotId={activeListing.id}
          sector={activeListing.category}
          customTitle={activeListing.title}
          customDepositUsdt={activeListing.depositUsdt}
          fullPriceLabel={activeListing.priceLabel}
        />
      )}
    </section>
  );
};
