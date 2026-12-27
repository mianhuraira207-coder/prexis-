import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';
import { CityMapCanvas } from '../components/CityMapCanvas';
import { SteelVisaCard } from '../components/SteelVisaCard';
import { RealEstateBookingsSection } from '../components/RealEstateBookingsSection';
import { BinanceBookingModal } from '../components/BinanceBookingModal';

gsap.registerPlugin(ScrollTrigger);

type WalkthroughTab = 'aggregate' | 'proposal' | 'execute';

const walkthroughContent: Record<
  WalkthroughTab,
  { eyebrow: string; title: string; body: string }
> = {
  aggregate: {
    eyebrow: 'What superintelligence could uncover',
    title: 'Who would move—and what would it take?',
    body: 'Superintelligence connects friends, budgets, and shared needs to find the city’s first residents.',
  },
  proposal: {
    eyebrow: 'The first city campaign',
    title: 'Build a new city in the physical world.',
    body: 'Superintelligence turns these patterns into a first-phase proposal: housing for linked groups, shared workspaces, and the services members need before they move.',
  },
  execute: {
    eyebrow: 'Execute',
    title: 'Superintelligence executes the proposal or puts execution out to bid.',
    body: 'For the city, members’ commitments to move establish demand. Superintelligence can use that demand to seek bids from governments, financiers, and developers to build it.',
  },
};

const pressCards = [
  {
    pub: 'The New York Times',
    pubClass: 'font-serif-garamond text-lg tracking-tight',
    date: 'September 22, 2026',
    headline: 'Tech-Utopian Movement Praxis Has Found a Home in Uruguay',
    to: '/uruguay',
  },
  {
    pub: 'VANITY FAIR',
    pubClass: 'font-serif-garamond text-base tracking-[0.14em]',
    date: 'June 4, 2025',
    headline: 'Welcome to Praxis: The High-Tech, High-Testosterone Eden That Will Save the World',
    to: '/agent',
  },
  {
    pub: 'Bloomberg',
    pubClass: 'font-sans-futura text-base font-semibold tracking-tight',
    date: 'April 8, 2025',
    headline: 'Sam Altman-Backed Praxis Scouts for Tech Utopia Base',
    to: '/uruguay',
  },
  {
    pub: 'THE WALL STREET JOURNAL.',
    pubClass: 'font-serif-garamond text-sm tracking-[0.1em]',
    date: 'October 15, 2024',
    headline: 'Tech Utopian Project Praxis Gets $525 Million in Commitments for Planned ‘Heroic’ City',
    to: '/neighborhood',
  },
];

const memberLogos = [
  'OpenAI',
  'Anthropic',
  'SpaceX',
  'Tesla',
  'Founders Fund',
  'Balenciaga',
  'Rick Owens',
  'Yeezy',
  'Harvard University',
  'Stanford University',
  'MIT',
  'Princeton University',
  'University of Oxford',
];

const residenceGallery = [
  {
    src: '/images/gallery-7star-resort.jpg',
    alt: 'Cliffside basalt & limestone 7-star coastal resort',
    priceLabel: '$14,500,000',
    depositUsdt: 15000,
  },
  {
    src: '/images/gallery-great-room.jpg',
    alt: 'Double-height oceanfront salon with green marble hearth',
    priceLabel: '$3,400,000',
    depositUsdt: 8500,
  },
  {
    src: '/images/gallery-villa-cantilever.jpg',
    alt: 'Cantilevered architectural villa with infinity pool',
    priceLabel: '$4,250,000',
    depositUsdt: 10000,
  },
  {
    src: '/images/gallery-ocean-pavilion.jpg',
    alt: 'Oceanfront infinity pool pavilion overlooking beach',
    priceLabel: '$2,900,000',
    depositUsdt: 7500,
  },
  {
    src: '/images/res-salon.jpg',
    alt: 'Classical salon with marble table and sea view',
    priceLabel: '$1,650,000',
    depositUsdt: 5000,
  },
  {
    src: '/images/res-pool-doors.jpg',
    alt: 'Stone terrace and pool beside bronze-framed doors',
    priceLabel: '$2,150,000',
    depositUsdt: 6000,
  },
  {
    src: '/images/res-spa.jpg',
    alt: 'Indoor spa pool under skylight with green marble',
    priceLabel: '$1,950,000',
    depositUsdt: 5500,
  },
  {
    src: '/images/res-terrace.jpg',
    alt: 'Limestone courtyard with olive trees and reflecting pool',
    priceLabel: '$1,850,000',
    depositUsdt: 5000,
  },
  {
    src: '/images/gallery-twilight-villa.jpg',
    alt: 'Twilight coastal limestone villa with reflecting pool & firepits',
    priceLabel: '$5,100,000',
    depositUsdt: 12000,
  },
  {
    src: '/images/gallery-moat-villa.jpg',
    alt: 'Travertine pavilion surrounded by turquoise water & stepping stones',
    priceLabel: '$3,800,000',
    depositUsdt: 9000,
  },
  {
    src: '/images/gallery-stepping-stones.jpg',
    alt: 'Floating marble terrace over coastal infinity pool',
    priceLabel: '$2,750,000',
    depositUsdt: 7000,
  },
  {
    src: '/images/gallery-angular-villa.jpg',
    alt: 'Cantilevered steel & veined marble oceanfront residence',
    priceLabel: '$4,900,000',
    depositUsdt: 11500,
  },
];

export const HomePage: React.FC = () => {
  const [activeWalkthrough, setActiveWalkthrough] = useState<WalkthroughTab>('aggregate');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [lightboxBooking, setLightboxBooking] = useState<{
    id: string;
    title: string;
    priceLabel: string;
    depositUsdt: number;
  } | null>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const committedRef = useRef<HTMLDivElement>(null);
  const demandRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Hero Video Zoom & Pan on Scroll
      if (heroVideoRef.current) {
        gsap.to(heroVideoRef.current, {
          scale: 1.16,
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // 2. Animated Property Counters
      if (committedRef.current) {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: 7214,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: committedRef.current,
            start: 'top 85%',
            once: true,
          },
          onUpdate: () => {
            if (committedRef.current) {
              committedRef.current.textContent = Math.round(obj.val).toLocaleString();
            }
          },
        });
      }

      if (demandRef.current) {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: 179,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: demandRef.current,
            start: 'top 85%',
            once: true,
          },
          onUpdate: () => {
            if (demandRef.current) {
              demandRef.current.textContent = `$${Math.round(obj.val)}B`;
            }
          },
        });
      }

      // 3. Subtle Parallax on Residence & Colonia Property Cards
      gsap.utils.toArray<HTMLElement>('.parallax-card').forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: i % 2 === 0 ? 18 : 34, opacity: 0.9 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              end: 'top 55%',
              scrub: true,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-white text-[#17191a]">
      {/* 1. HERO (#home) */}
      <section
        id="home"
        className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#202524]"
      >
        <video
          ref={heroVideoRef}
          autoPlay
          muted
          loop
          playsInline
          poster="/images/hero-hills.jpg"
          className="absolute inset-0 h-full w-full object-cover will-change-transform"
        >
          <source src="/videos/hero-city.mp4" type="video/mp4" />
        </video>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(rgba(0,0,0,0.04) 25%, rgba(0,0,0,0.18) 55%, rgba(0,0,0,0.62) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-4xl px-6 pt-16 text-center text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.45)]">
          <div className="mb-4 font-mono-chivo text-[11px] uppercase tracking-[0.28em] text-white/85">
            2027 LAUNCH ANNOUNCED WORLDWIDE · WORLD NO. 1 NEOSTATE
          </div>
          <h1 className="font-sans-futura text-3xl font-light uppercase tracking-[0.16em] sm:text-5xl lg:text-[54px] lg:leading-[1.12]">
            PRAXIS IS THE FIRST NEOSTATE.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl font-serif-garamond text-xl italic leading-snug text-[#ffffffef] sm:text-2xl">
            The multi-billionaires&apos; elite paradise—0% tax, superyacht marinas, private casinos, sovereign banks, and 7-star coastal living.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-7">
            <Link
              to="/agent"
              className="border border-white px-7 py-3.5 text-[12px] uppercase tracking-[0.18em] text-white transition-colors hover:bg-white hover:text-[#17191a]"
            >
              JOIN PRAXIS
            </Link>
            <Link
              to="/uruguay"
              className="text-[12px] uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-75"
            >
              OUR NEW CITY IN URUGUAY &nbsp;→
            </Link>
            <a
              href="#bookings"
              className="inline-flex items-center gap-2 bg-white px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-[#17191a] shadow-lg transition-all hover:bg-[#f5f6f6]"
            >
              <span>BOOKINGS &amp; 7-STAR HOTEL</span>
              <span>→</span>
            </a>
            <Link
              to="/reserve"
              className="inline-flex items-center gap-2 border border-[#d4af37] bg-[#0d223d]/90 px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-[#e6c667] shadow-lg transition-all hover:bg-[#0d223d]"
            >
              <span>PREXIS COUNTRY 24H PORTAL</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. NEOSTATE & IN THE NEWS (#digital-nation) */}
      <section id="digital-nation" className="bg-white px-[4.5%] py-24">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="section-heading text-3xl sm:text-4xl">NEOSTATE</h2>
          </div>
          <div className="md:col-span-7">
            <p className="font-serif-garamond text-2xl leading-snug text-[#17191a] sm:text-3xl">
              Bitcoin gave our generation its own currency. We are using superintelligence to create our own society.
            </p>
            <p className="mt-5 text-[16px] leading-relaxed text-[#565b5e]">
              A society that begins online, unites people through a shared culture, and uses superintelligence to facilitate collective action to create a new city in the physical world.
            </p>
          </div>
        </div>

        {/* In the news */}
        <div id="news" className="mt-20 border-t border-[#dedfe0] pt-10">
          <div className="flex items-center justify-between">
            <span className="eyebrow">IN THE NEWS</span>
            <Link to="/uruguay" className="text-link text-[11.5px] uppercase tracking-[0.16em] text-[#17191a]">
              ALL NEWS
            </Link>
          </div>

          <div className="mt-8 grid gap-x-10 gap-y-10 md:grid-cols-2">
            {pressCards.map((item) => (
              <Link
                key={item.headline}
                to={item.to}
                className="group block border-b border-[#dedfe0] pb-8"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className={`${item.pubClass} text-[#17191a]`}>{item.pub}</span>
                  <span className="text-[12px] text-[#777a7c]">{item.date}</span>
                </div>
                <h3 className="mt-4 font-serif-garamond text-xl leading-snug text-[#17191a] group-hover:underline decoration-[#929597] underline-offset-4 sm:text-2xl">
                  {item.headline}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2B. ELON MUSK · BIGGEST PROJECT IN THE WORLD */}
      <section className="border-t border-[#dedfe0] bg-white px-[4.5%] py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="eyebrow">VISIONARY LEADERSHIP · ELON MUSK</div>
            <h2 className="section-heading mt-3 text-3xl sm:text-4xl">
              THE BIGGEST PROJECT IN THE WORLD.
            </h2>
            <p className="mt-5 font-serif-garamond text-2xl leading-snug text-[#17191a]">
              Spearheaded by Elon Musk&apos;s civilizational vision—building Earth&apos;s premier 0% tax sanctuary and frontier city before Mars.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#383b3d]">
              Combining sovereign-grade infrastructure, AI-driven coordination, superyacht marinas, private banks, and elite classical estates into the most ambitious human settlement on Earth—trusted by global founders, principals, and institutional investors.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#bookings"
                className="bg-[#17191a] px-6 py-3.5 text-[11px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#000000]"
              >
                RESERVE YOUR RESIDENCE →
              </a>
              <Link
                to="/neighborhood"
                className="border border-[#17191a] px-6 py-3.5 text-[11px] uppercase tracking-[0.16em] text-[#17191a] transition-colors hover:bg-[#17191a] hover:text-white"
              >
                EXPLORE 120 PLOTS
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            <div className="overflow-hidden border border-[#dedfe0] bg-[#fafbfb]">
              <img
                src="/images/elon-mars.jpg"
                alt="Elon Musk — Multi-planetary and frontier city vision"
                className="h-72 w-full object-cover"
              />
              <div className="border-t border-[#dedfe0] bg-white px-4 py-3 font-sans-futura text-[11px] uppercase tracking-[0.14em] text-[#17191a]">
                Frontier Civilization &amp; Neostate Vision
              </div>
            </div>
            <div className="overflow-hidden border border-[#dedfe0] bg-[#fafbfb]">
              <img
                src="/images/elon-estates.jpg"
                alt="Elon Musk — Classical elite estates and residences"
                className="h-72 w-full object-cover"
              />
              <div className="border-t border-[#dedfe0] bg-white px-4 py-3 font-sans-futura text-[11px] uppercase tracking-[0.14em] text-[#17191a]">
                Classical Sovereign Estates &amp; Sanctuaries
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THE FIRST CITY CAMPAIGN (#city) */}
      <section id="city" className="border-t border-[#dedfe0] bg-[#fafbfb] px-[4.5%] py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="eyebrow">THE FIRST CITY CAMPAIGN</div>
            <h2 className="section-heading mt-3 text-3xl sm:text-4xl">
              BUILDING A PHYSICAL CITY.
            </h2>
          </div>
          <div className="text-left md:text-right">
            <div className="text-[12px] text-[#777a7c]">Concept studies for Praxis</div>
            <div className="mt-1 font-sans-futura text-sm tracking-[0.14em] text-[#17191a]">
              <strong>ZHA</strong> Zaha Hadid Architects
            </div>
          </div>
        </div>

        {/* 2 Metric Stat Cards with Animated Counters */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:max-w-xl">
          <div className="border border-[#dedfe0] bg-white p-6 transition-shadow duration-300 hover:shadow-md">
            <div ref={committedRef} className="font-serif-garamond text-4xl text-[#17191a] sm:text-5xl">
              7,214
            </div>
            <div className="eyebrow mt-2">COMMITTED TO MOVE</div>
            <div className="mt-1 font-mono-chivo text-[10px] text-[#777a7c]">Live count</div>
          </div>
          <div className="border border-[#dedfe0] bg-white p-6 transition-shadow duration-300 hover:shadow-md">
            <div ref={demandRef} className="font-serif-garamond text-4xl text-[#17191a] sm:text-5xl">
              $179B
            </div>
            <div className="eyebrow mt-2">HOUSING DEMAND</div>
          </div>
        </div>

        {/* Interactive City Map */}
        <div className="mt-8">
          <CityMapCanvas />
        </div>

        {/* Campaign I · Commit to Move */}
        <div className="mt-12 grid gap-10 border-t border-[#dedfe0] pt-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="eyebrow">CAMPAIGN I · COMMIT TO MOVE</div>
            <h3 className="mt-3 font-serif-garamond text-3xl text-[#17191a]">
              Help bring a city into existence.
            </h3>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/app"
                className="border border-[#17191a] px-6 py-3 text-[11px] uppercase tracking-[0.16em] text-[#17191a] transition-colors hover:bg-[#17191a] hover:text-white"
              >
                COMMIT TO MOVE
              </Link>
              <Link
                to="/neighborhood"
                className="border border-[#17191a] px-6 py-3 text-[11px] uppercase tracking-[0.16em] text-[#17191a] transition-colors hover:bg-[#17191a] hover:text-white"
              >
                BUILD YOUR NEIGHBORHOOD
              </Link>
            </div>
          </div>
          <div className="md:col-span-6 flex items-center">
            <p className="text-[16px] leading-relaxed text-[#565b5e]">
              Describe your dream city and commit to move. Our shared demand can unlock the location, financing, and partners to build it.
            </p>
          </div>
        </div>
      </section>

      {/* 4. LUXURY RESIDENCES AND RESORTS (#residences) — Sticky Split-Screen Tour */}
      <section id="residences" className="border-t border-[#dedfe0] bg-white px-[4.5%] py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <div className="eyebrow">PRAXIS I · URUGUAY</div>
            <h2 className="section-heading mt-3 text-3xl sm:text-4xl">
              LUXURY RESIDENCES AND RESORTS.
            </h2>
            <p className="mt-6 font-serif-garamond text-2xl leading-snug text-[#17191a] sm:text-3xl">
              Stripped classicism for the present day. Stone, bronze, and water, set out with the discipline of the Italian Rationalists.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-[#565b5e]">
              Praxis I in Uruguay pairs classical proportion with monolithic travertine, quiet reflecting pools, and waterfront courtyards designed for enduring civic life.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#dedfe0] pt-6 font-mono-chivo text-[11px] uppercase tracking-wider text-[#565b5e]">
              <div>
                <div className="text-[#777a7c]">TYPOLOGY</div>
                <div className="mt-1 text-[#17191a]">Villas &amp; Salons</div>
              </div>
              <div>
                <div className="text-[#777a7c]">MATERIALS</div>
                <div className="mt-1 text-[#17191a]">Travertine &amp; Bronze</div>
              </div>
            </div>

            <div className="mt-6">
              <Link
                to="/neighborhood"
                className="inline-block border border-[#17191a] px-6 py-3 text-[11px] uppercase tracking-[0.16em] text-[#17191a] transition-colors hover:bg-[#17191a] hover:text-white"
              >
                RESERVE A PLOT →
              </Link>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {residenceGallery.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setLightboxIdx(i)}
                className="parallax-card group text-left overflow-hidden border border-[#dedfe0] bg-[#fafbfb] transition-all duration-500 hover:-translate-y-1 hover:shadow-xl cursor-pointer"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center bg-white/90 text-[#17191a] opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="border-t border-[#dedfe0] bg-white px-4 py-3 font-mono-chivo text-[10px] uppercase tracking-wider text-[#565b5e]">
                  {img.alt}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4B. ELITE REAL ESTATE & 7-STAR HOTEL BOOKINGS (#bookings) */}
      <RealEstateBookingsSection />

      {/* 5. BEGINNING IN +COLONIA (#colonia) */}
      <section id="colonia" className="border-b border-[#dedfe0] bg-white px-[4.5%] pb-24 pt-10">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="eyebrow">PHASE I</div>
            <h2 className="section-heading mt-3 text-3xl sm:text-4xl">
              BEGINNING IN +COLONIA.
            </h2>
          </div>
          <div className="md:col-span-7">
            <p className="font-serif-garamond text-2xl leading-snug text-[#17191a] sm:text-3xl">
              A waterfront neighborhood of private residences, a resort, and spaces for art and music.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-[#565b5e]">
              In partnership with +Colonia beside historic Colonia del Sacramento, Praxis residents will move into initial waterfront apartments in mid-2027 while dedicated neighborhood land purchases begin in late 2027.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="overflow-hidden border border-[#dedfe0]">
            <img
              src="/images/colonia-nyt-1.jpg"
              alt="Construction crew setting rooftop formwork above the Rio de la Plata at +Colonia"
              className="aspect-[3/2] w-full object-cover"
            />
          </div>
          <div className="overflow-hidden border border-[#dedfe0]">
            <img
              src="/images/colonia-nyt-2.jpg"
              alt="Worker crossing concrete atrium under safety net at +Colonia"
              className="aspect-[3/2] w-full object-cover"
            />
          </div>
        </div>
        <p className="mt-3 text-[12px] text-[#777a7c]">
          Under construction at +Colonia, September 2026. The first residents will live in these buildings while the Praxis neighborhood takes shape around them. Photographs: The New York Times.
        </p>
      </section>

      {/* 6. SUPERINTELLIGENCE FOR COLLECTIVE ACTION (#nation) */}
      <section id="nation" className="bg-[#fafbfb] px-[4.5%] py-24">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="eyebrow">AN AUTONOMOUS POLITICAL ENTITY</div>
            <h2 className="section-heading mt-3 text-3xl sm:text-4xl">
              SUPERINTELLIGENCE FOR COLLECTIVE ACTION
            </h2>
          </div>
          <div className="md:col-span-7 flex items-center">
            <p className="text-[16px] leading-relaxed text-[#565b5e]">
              Praxis is building toward an autonomous nation guided by a constitution, human oversight, and a superintelligence token budget—turning shared member preferences into coordinated real-world execution.
            </p>
          </div>
        </div>

        {/* Interactive Walkthrough Box */}
        <div className="mt-12 border border-[#dedfe0] bg-white">
          <div className="flex items-center justify-between border-b border-[#dedfe0] px-6 py-4">
            <span className="text-[13px] font-medium text-[#17191a]">Building a new city</span>
            <span className="text-[12px] text-[#777a7c]">Illustrative walkthrough</span>
          </div>

          <div className="grid border-b border-[#dedfe0] sm:grid-cols-3">
            {[
              { id: 'aggregate', label: 'Aggregate preferences' },
              { id: 'proposal', label: 'Create proposal' },
              { id: 'execute', label: 'Execute' },
            ].map((tab) => {
              const active = activeWalkthrough === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveWalkthrough(tab.id as WalkthroughTab)}
                  className={`border-b-2 px-6 py-4 text-left text-[12px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    active
                      ? 'border-[#17191a] text-[#17191a] font-medium'
                      : 'border-transparent text-[#777a7c] hover:text-[#17191a]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="p-8 sm:p-12">
            <div className="eyebrow">{walkthroughContent[activeWalkthrough].eyebrow}</div>
            <h3 className="mt-3 font-serif-garamond text-3xl text-[#17191a]">
              {walkthroughContent[activeWalkthrough].title}
            </h3>
            <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#565b5e]">
              {walkthroughContent[activeWalkthrough].body}
            </p>
          </div>
        </div>
      </section>

      {/* 7. LIFE IN PRAXIS (#people) */}
      <section id="people" className="border-t border-[#dedfe0] bg-white px-[4.5%] py-24">
        <div className="max-w-3xl">
          <h2 className="section-heading text-3xl sm:text-4xl">LIFE IN PRAXIS.</h2>
          <p className="mt-4 font-serif-garamond text-2xl text-[#17191a] sm:text-3xl">
            Using superintelligence wealth to fund culture creation.
          </p>
          <p className="mt-4 text-[16px] leading-relaxed text-[#565b5e]">
            Founders, artists, musicians, and designers turning superintelligence wealth into art, music, film, nightlife, and enduring physical spaces.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            '/images/gallery-ocean-living.jpg',
            '/images/gallery-dining-hall.jpg',
            '/images/gallery-mezzanine.jpg',
            '/images/gallery-mosaic-lounge.jpg',
            '/images/gallery-courtyard-pool.jpg',
            '/images/gallery-7star-resort.jpg',
          ].map((src, idx) => (
            <div key={idx} className="overflow-hidden border border-[#dedfe0]">
              <img
                src={src}
                alt={`Praxis community archive ${idx + 1}`}
                className="aspect-[4/5] w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>
        <p className="mt-3 text-[12px] text-[#777a7c]">From the Praxis community archive.</p>

        {/* Members from: logo wall */}
        <div className="mt-16 border-t border-[#dedfe0] pt-10">
          <div className="eyebrow">Members from:</div>
          <div className="mt-6 flex flex-wrap items-center gap-x-9 gap-y-5">
            {memberLogos.map((name) => (
              <span
                key={name}
                className="font-sans-futura text-sm tracking-[0.12em] uppercase text-[#565b5e]"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 8. MEMBERSHIP (#membership) */}
      <section id="membership" className="border-t border-[#dedfe0] bg-white px-[4.5%] py-24">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SteelVisaCard />
          </div>

          <div className="lg:col-span-6">
            <h2 className="section-heading text-3xl sm:text-4xl">MEMBERSHIP</h2>
            <p className="mt-4 font-serif-garamond text-2xl text-[#17191a] sm:text-3xl">
              The Praxis app connects our community online and around the world.
            </p>

            <div className="mt-8 divide-y divide-[#dedfe0] border-t border-b border-[#dedfe0]">
              {[
                'Private messaging',
                'Superintelligence introductions & community',
                'Campaigns',
                'Events & spaces',
              ].map((row) => (
                <div key={row} className="py-4 text-[15px] text-[#17191a]">
                  {row}
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/app"
                className="bg-[#17191a] px-8 py-3.5 text-[12px] uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#383b3d]"
              >
                JOIN PRAXIS
              </Link>
              <Link
                to="/agent"
                className="border border-[#17191a] px-6 py-3.5 text-[12px] uppercase tracking-[0.18em] text-[#17191a] transition-colors hover:bg-[#17191a] hover:text-white"
              >
                AI ADMISSIONS AGENT
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. PRAXIS DEVELOPMENT (#development) */}
      <section id="development" className="border-t border-[#dedfe0] bg-white px-[4.5%] py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="eyebrow">PRAXIS DEVELOPMENT</div>
            <h2 className="section-heading mt-3 text-3xl sm:text-4xl">
              REAL ESTATE FOR THE SUPERINTELLIGENCE AGE.
            </h2>
            <p className="mt-4 font-serif-garamond text-2xl text-[#17191a]">
              Master-planned coastal districts built with classical permanence.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#565b5e]">
              Praxis Development partners with landowners, architects, and institutional capital to turn member housing demand into walkable, sovereign-grade neighborhoods.
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="overflow-hidden border border-[#dedfe0]">
              <img
                src="/images/hero-hills.jpg"
                alt="Open grassland and rolling hills from the Praxis archive"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <p className="mt-2.5 text-[12px] text-[#777a7c]">From the Praxis archive.</p>
          </div>
        </div>
      </section>

      {/* 10. GOVERNMENT PARTNERSHIPS (#governments) */}
      <section id="governments" className="border-t border-[#dedfe0] bg-white px-[4.5%] py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="eyebrow">GOVERNMENT PARTNERSHIPS</div>
            <h2 className="section-heading mt-3 text-3xl sm:text-4xl">
              BRING THE SUPERINTELLIGENCE ECONOMY TO YOUR COUNTRY.
            </h2>
            <p className="mt-4 font-serif-garamond text-2xl text-[#17191a]">
              Transparent public-private collaboration under national law.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#565b5e]">
              Praxis works alongside forward-looking municipalities and national immigration frameworks—beginning with Uruguay—to attract high-output founders, researchers, and capital.
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="overflow-hidden border border-[#dedfe0]">
              <img
                src="/images/gallery-twilight-villa.jpg"
                alt="Twilight coastal city villa overlooking the sea"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 11. IDEAS (#ideas) */}
      <section id="ideas" className="border-t border-[#dedfe0] bg-white px-[4.5%] py-24">
        <div className="flex items-center justify-between">
          <span className="eyebrow">IDEAS &amp; JOURNAL</span>
          <Link to="/blog" className="text-link text-[11.5px] uppercase tracking-[0.16em] text-[#17191a]">
            ALL CONTENT
          </Link>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {[
            { title: 'Sovereign Intelligence', img: '/images/res-statue.jpg', to: '/blog/sovereign-intelligence' },
            { title: 'Life After Labor', img: '/images/res-terrace.jpg', to: '/blog/life-after-labor' },
            { title: 'Singularity Politics', img: '/images/res-aerial.jpg', to: '/blog/singularity-politics' },
          ].map((card) => (
            <Link key={card.title} to={card.to} className="group block">
              <div className="overflow-hidden border border-[#dedfe0]">
                <img
                  src={card.img}
                  alt={card.title}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 font-sans-futura text-sm uppercase tracking-[0.14em] text-[#17191a] group-hover:underline underline-offset-4">
                {card.title}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      {/* 12. CLOSING CTA BANNER */}
      <section className="relative overflow-hidden border-t border-b border-[#dedfe0] bg-white px-[4.5%] py-28 text-center">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-18"
        >
          <source src="/videos/hero-city.mp4" type="video/mp4" />
        </video>
        <div className="relative z-10">
          <h2 className="section-heading text-2xl sm:text-4xl">
            MEET ME IN THE ETERNAL CITY
          </h2>
          <div className="mt-8">
            <Link
              to="/login"
              className="inline-block bg-[#17191a] px-9 py-4 text-[12px] uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#383b3d]"
            >
              JOIN PRAXIS
            </Link>
          </div>
        </div>
      </section>

      {/* High-Resolution Architectural Lightbox */}
      {lightboxIdx !== null && (
        <div
          data-lenis-prevent
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl border border-[#dedfe0] bg-white text-[#17191a] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#dedfe0] bg-white px-5 py-3.5">
              <span className="font-sans-futura text-[11px] uppercase tracking-[0.16em] text-[#17191a]">
                {lightboxIdx + 1} / {residenceGallery.length} · {residenceGallery[lightboxIdx].alt}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="text-[#565b5e] hover:text-[#17191a] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex items-center justify-center bg-[#fafbfb]">
              <img
                src={residenceGallery[lightboxIdx].src}
                alt={residenceGallery[lightboxIdx].alt}
                className="max-h-[72vh] w-full object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((i) =>
                    i === null ? 0 : (i - 1 + residenceGallery.length) % residenceGallery.length
                  )
                }
                aria-label="Previous image"
                className="absolute left-3 flex h-10 w-10 items-center justify-center border border-[#dedfe0] bg-white/95 text-[#17191a] shadow-md hover:bg-[#17191a] hover:text-white cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((i) => (i === null ? 0 : (i + 1) % residenceGallery.length))
                }
                aria-label="Next image"
                className="absolute right-3 flex h-10 w-10 items-center justify-center border border-[#dedfe0] bg-white/95 text-[#17191a] shadow-md hover:bg-[#17191a] hover:text-white cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#dedfe0] bg-white px-5 py-4">
              <div>
                <span className="font-serif-garamond text-xl text-[#17191a]">
                  {residenceGallery[lightboxIdx].priceLabel} · Lock Deposit:{' '}
                  <strong>{residenceGallery[lightboxIdx].depositUsdt.toLocaleString()} USDT</strong>
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  const selected = residenceGallery[lightboxIdx];
                  setLightboxBooking({
                    id: `RES-${String(lightboxIdx + 1).padStart(2, '0')}`,
                    title: selected.alt,
                    priceLabel: selected.priceLabel,
                    depositUsdt: selected.depositUsdt,
                  });
                  setLightboxIdx(null);
                }}
                className="bg-[#17191a] px-6 py-3 font-mono-chivo text-[11px] font-medium uppercase tracking-[0.16em] text-white shadow-sm transition-colors hover:bg-[#000000] cursor-pointer"
              >
                Reserve Residence ({residenceGallery[lightboxIdx].depositUsdt.toLocaleString()} USDT) →
              </button>
            </div>
          </div>
        </div>
      )}

      {lightboxBooking && (
        <BinanceBookingModal
          open={Boolean(lightboxBooking)}
          onClose={() => setLightboxBooking(null)}
          plotId={lightboxBooking.id}
          sector="Praxis I · Luxury Residence"
          customTitle={lightboxBooking.title}
          customDepositUsdt={lightboxBooking.depositUsdt}
          fullPriceLabel={lightboxBooking.priceLabel}
        />
      )}
    </div>
  );
};
