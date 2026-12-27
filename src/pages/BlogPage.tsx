import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ShieldCheck, Lock, Wallet } from 'lucide-react';

export interface BlogArticle {
  slug: string;
  category: string;
  readTime: string;
  date: string;
  title: string;
  subtitle: string;
  image: string;
  paragraphs: string[];
  highlights: string[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'sovereign-intelligence',
    category: 'World No. 1 Neostate',
    readTime: '4 Min Read',
    date: 'November 2026',
    title: 'Sovereign Intelligence: Why Praxis Is the World’s Safest & Most Elite Neostate',
    subtitle:
      'A peaceful coastal sanctuary engineered for founders, families, and global builders—combining high security, encrypted coordination, and timeless architecture.',
    image: '/images/res-statue.jpg',
    paragraphs: [
      'Modern cities have grown louder, less safe, and disconnected from human flourishing. Praxis was founded to solve this at civilizational scale: building the World’s No. 1 Neostate where high-trust builders live in a peaceful environment backed by 24/7 high security and architectural permanence.',
      'From the moment you create your encrypted member account, every coordinate—from private E2EE messaging on app.prx.city to Binance Pay property reservations—is protected with strict zero-knowledge privacy standards.',
      'Whether you are reserving a waterfront apartment, a turnkey built house, or a coastal land plot in +Colonia, Uruguay, Praxis turns shared vision into immediate, verifiable ownership.',
    ],
    highlights: [
      'World’s Safest Neostate Community with 24/7 High Security',
      'End-to-End Encrypted Member Data & Private Coordination',
      'Instant Plot & Residence Reservations via Binance Pay / USDT',
    ],
  },
  {
    slug: 'life-after-labor',
    category: 'Elite Real Estate · +Colonia',
    readTime: '5 Min Read',
    date: 'November 2026',
    title: 'Life After Labor: Inside +Colonia’s Elite Travertine Homes & Waterfront Apartments',
    subtitle:
      'Italian Rationalist proportions, monolithic travertine, and serene reflecting pools—just a short ferry ride from Buenos Aires.',
    image: '/images/res-terrace.jpg',
    paragraphs: [
      'True luxury is quietness, proportion, and permanence. Our residences in +Colonia, Uruguay reject disposable glass towers in favor of honed travertine colonnades, bronze-framed doors, olive-tree courtyards, and private reflecting pools overlooking the sea.',
      'Phase I apartments welcome early residents and fellows in mid-2027, followed by dedicated Praxis neighborhood land purchases in late 2027. Through our Interactive Neighborhood Builder, you can inspect every plot, customize your facade, and invite friends to claim neighboring parcels.',
      'With transparent pricing and instant Binance Pay / USDT booking deposits, securing your family’s sanctuary takes less than two minutes.',
    ],
    highlights: [
      'Turnkey Built Houses, Sky Apartments & Custom Coastal Land',
      'Mid-2027 First Wave Move-In & Late 2027 Land Allocation',
      'Exportable Architectural Plot Dossiers & Neighbor Invitations',
    ],
  },
  {
    slug: 'singularity-politics',
    category: '7-Star Hospitality & Investment',
    readTime: '4 Min Read',
    date: 'November 2026',
    title: 'Singularity Politics & 7-Star Living: Book Your Royal Suite or Coastal Hotel Asset',
    subtitle:
      'Experience 7-star coastal hospitality or acquire institutional-grade boutique hotel properties in the fastest-growing frontier city.',
    image: '/images/res-aerial.jpg',
    paragraphs: [
      'Before relocating permanently, prospective citizens and global investors can experience Praxis firsthand at our 7-Star Sovereign Resort—featuring private thermal spas, chauffeur-driven transfers, and quiet oceanfront suites.',
      'For institutional buyers and hospitality founders, Praxis also offers turnkey Hotels For Sale along the +Colonia beachfront, capturing surging global demand from over 7,214 committed residents and $179B in housing demand.',
      'Every reservation and deposit is settled seamlessly through Binance Pay or USDT (BEP20 / TRC20 / ERC20) with instant encrypted confirmation.',
    ],
    highlights: [
      '7-Star Royal Suites Available for Instant Nightly & Seasonal Booking',
      'Turnkey Boutique Hotels For Sale with Full Ownership Rights',
      'Backed by 7,214+ Committed Members & $179B Housing Demand',
    ],
  },
];

export const BlogPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const activeArticle = slug ? BLOG_ARTICLES.find((a) => a.slug === slug) : null;

  if (activeArticle) {
    return (
      <article className="bg-white px-[4.5%] py-16 text-[#17191a]">
        <div className="mx-auto max-w-4xl">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 font-mono-chivo text-xs uppercase tracking-widest text-[#777a7c] hover:text-[#17191a]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Praxis Articles</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-4 font-mono-chivo text-[11px] uppercase tracking-[0.18em] text-[#777a7c]">
            <span>{activeArticle.category}</span>
            <span>·</span>
            <span>{activeArticle.date}</span>
            <span>·</span>
            <span>{activeArticle.readTime}</span>
          </div>

          <h1 className="mt-4 font-serif-garamond text-4xl leading-tight text-[#17191a] sm:text-5xl">
            {activeArticle.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#565b5e]">
            {activeArticle.subtitle}
          </p>

          <div className="mt-8 overflow-hidden border border-[#dedfe0]">
            <img
              src={activeArticle.image}
              alt={activeArticle.title}
              className="h-[420px] w-full object-cover"
            />
          </div>

          <div className="mt-10 space-y-6 text-[17px] leading-relaxed text-[#383b3d]">
            {activeArticle.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="mt-10 border border-[#dedfe0] bg-[#fafbfb] p-7">
            <div className="eyebrow">Key Highlights</div>
            <ul className="mt-4 space-y-2.5 text-sm text-[#17191a]">
              {activeArticle.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#17191a]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#dedfe0] pt-8">
            <div className="flex items-center gap-2 font-mono-chivo text-xs text-[#565b5e]">
              <Lock className="h-4 w-4 text-[#17191a]" />
              <span>Encrypted Booking · Binance Pay &amp; USDT Accepted</span>
            </div>
            <a
              href="/#bookings"
              className="inline-flex items-center gap-2 bg-[#17191a] px-6 py-3.5 font-mono-chivo text-[11px] uppercase tracking-[0.16em] text-white hover:bg-[#000000]"
            >
              <Wallet className="h-4 w-4 text-[#F0B90B]" />
              <span>Book Elite Home or 7-Star Suite →</span>
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <div className="bg-white px-[4.5%] py-16 text-[#17191a]">
      <div className="border-b border-[#dedfe0] pb-8">
        <div className="eyebrow">PRAXIS JOURNAL · SEO &amp; RESEARCH</div>
        <h1 className="section-heading mt-2 text-3xl sm:text-5xl">
          IDEAS, ARCHITECTURE &amp; THE WORLD NO. 1 NEOSTATE.
        </h1>
        <p className="mt-4 max-w-2xl font-serif-garamond text-2xl text-[#565b5e]">
          Inside Praxis: why global founders and families are choosing high-security, peaceful coastal living in +Colonia, Uruguay.
        </p>
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-3">
        {BLOG_ARTICLES.map((art) => (
          <Link key={art.slug} to={`/blog/${art.slug}`} className="group flex flex-col justify-between border border-[#dedfe0] bg-white transition-all hover:-translate-y-1 hover:shadow-lg">
            <div>
              <div className="overflow-hidden">
                <img
                  src={art.image}
                  alt={art.title}
                  className="h-60 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="font-mono-chivo text-[10px] uppercase tracking-[0.16em] text-[#777a7c]">
                  {art.category} · {art.readTime}
                </div>
                <h2 className="mt-2 font-serif-garamond text-2xl leading-snug text-[#17191a] group-hover:underline underline-offset-4">
                  {art.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#565b5e]">{art.subtitle}</p>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-[#dedfe0] px-6 py-4 font-mono-chivo text-[11px] uppercase tracking-wider text-[#17191a]">
              <span>Read Article</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
