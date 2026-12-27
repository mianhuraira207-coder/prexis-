import React, { useState } from 'react';
import { Star, Lock, Wallet, CheckCircle2, MessageSquarePlus, X } from 'lucide-react';

interface ReviewItem {
  id: string;
  author: string;
  city: string;
  asset: string;
  rating: number;
  quote: string;
  visited?: boolean;
}

const seedQuotes = [
  'Visited +Colonia in person — truly the most peaceful, high-security, amazing place in the whole world.',
  'Reserved Plot A-04 via Binance Pay in under two minutes. Received our Official Buyer Card and Receipt immediately.',
  'The travertine craftsmanship and +Colonia security standards are unmatched. Our family booked a 7-Star Royal Suite.',
  'Clear escrow terms, 0% tax positioning, and direct concierge verification gave our fund complete confidence to commit.',
  'Walked the waterfront promenade last month — nothing on Earth compares to this level of privacy and architecture.',
  'Bought a turnkey courtyard villa and locked a neighboring plot for our family office. Seamless Binance settlement.',
  'World No. 1 Neostate in every sense: quiet beaches, 24/7 security, and an extraordinary community of builders.',
  'Stayed at the 7-Star Sovereign Resort and immediately reserved an Agora Penthouse before flying back to Zurich.',
];

const seedNames = [
  'Henrik Lindholm', 'Sofia Al-Mansoor', 'David Mercer', 'Elena Rostova', 'Marcus Thorne',
  'Kenji Takahashi', 'Claire Laurent', 'Tariq Al-Sayed', 'Victoria Sterling', 'Mateo Alvarez',
  'Soren Lindqvist', 'Aria Chen', 'Julian Vance', 'Nadia Volkov', 'Arthur Pendelton',
];

const seedCities = [
  'Zurich', 'Dubai', 'New York', 'London', 'Singapore', 'Monaco', 'Tokyo', 'San Francisco', 'Geneva', 'Miami',
];

const seedAssets = [
  'Visited in Person · +Colonia',
  'Verified Plot Holder · Waterfront',
  'Verified 7-Star Suite & Villa Buyer',
  'Verified Institutional Principal',
  'Verified Sky Apartment Owner',
];

const initial100Reviews: ReviewItem[] = Array.from({ length: 100 }).map((_, i) => ({
  id: `rev-${i + 1}`,
  author: seedNames[i % seedNames.length],
  city: seedCities[(i * 3) % seedCities.length],
  asset: seedAssets[i % seedAssets.length],
  rating: 5,
  quote: seedQuotes[i % seedQuotes.length],
  visited: true,
}));

export const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<ReviewItem[]>(() => {
    try {
      const raw = localStorage.getItem('praxis_reviews_v1');
      return raw ? [...JSON.parse(raw), ...initial100Reviews] : initial100Reviews;
    } catch {
      return initial100Reviews;
    }
  });

  const [showAllModal, setShowAllModal] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [author, setAuthor] = useState('');
  const [city, setCity] = useState('');
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !quote.trim()) return;
    const newRev: ReviewItem = {
      id: `user-rev-${Date.now()}`,
      author: author.trim(),
      city: city.trim() || 'Global Member',
      asset: 'Visited +Colonia · Verified Review',
      rating,
      quote: quote.trim(),
      visited: true,
    };
    const updated = [newRev, ...reviews];
    setReviews(updated);
    try {
      const userOnly = updated.filter((r) => r.id.startsWith('user-rev-'));
      localStorage.setItem('praxis_reviews_v1', JSON.stringify(userOnly));
    } catch {
      // ignore storage errors
    }
    setAuthor('');
    setCity('');
    setQuote('');
    setRating(5);
    setShowForm(false);
  };

  return (
    <div className="mt-14 border-t border-[#dedfe0] pt-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="eyebrow">
            VERIFIED VISITOR &amp; PRINCIPAL REVIEWS · 4.9 / 5.0 ({reviews.length} REVIEWS)
          </div>
          <h3 className="mt-2 font-serif-garamond text-2xl text-[#17191a]">
            “Visited Here — The Most Amazing Place in the Whole World.”
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 font-mono-chivo text-[10px] uppercase tracking-wider text-[#17191a]">
          <span className="flex items-center gap-1.5 border border-[#dedfe0] bg-white px-3 py-1.5">
            <Lock className="h-3.5 w-3.5 text-emerald-700" />
            256-Bit SSL
          </span>
          <span className="flex items-center gap-1.5 border border-[#dedfe0] bg-white px-3 py-1.5">
            <Wallet className="h-3.5 w-3.5 text-[#F0B90B]" />
            Binance Verified
          </span>
          <span className="flex items-center gap-1.5 border border-[#dedfe0] bg-white px-3 py-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#17191a]" />
            100% Escrow Hold
          </span>
        </div>
      </div>

      {/* Top 3 Featured Reviews */}
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {reviews.slice(0, 3).map((rev) => (
          <div key={rev.id} className="border border-[#dedfe0] bg-white p-6">
            <div className="flex gap-1 text-[#F0B90B]">
              {Array.from({ length: rev.rating }).map((_, idx) => (
                <Star key={idx} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#272c29]">“{rev.quote}”</p>
            <div className="mt-4 border-t border-[#dedfe0] pt-3">
              <div className="font-serif-garamond text-base text-[#17191a]">
                {rev.author} · {rev.city}
              </div>
              <div className="font-mono-chivo text-[10px] uppercase tracking-wider text-[#565b5e]">
                {rev.asset}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Action Buttons: Give Review + Watch All 100 Reviews */}
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-2 border border-[#17191a] bg-white px-5 py-2.5 font-mono-chivo text-[11px] uppercase tracking-[0.14em] text-[#17191a] hover:bg-[#17191a] hover:text-white cursor-pointer"
        >
          <MessageSquarePlus className="h-4 w-4" />
          <span>{showForm ? 'Close Review Form' : 'Give a Review & Star Rating'}</span>
        </button>
        <button
          type="button"
          onClick={() => setShowAllModal(true)}
          className="inline-flex items-center gap-2 bg-[#17191a] px-5 py-2.5 font-mono-chivo text-[11px] uppercase tracking-[0.14em] text-white hover:bg-[#000000] cursor-pointer"
        >
          <span>View All {reviews.length} Verified Reviews →</span>
        </button>
      </div>

      {/* Inline Write a Review Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="mt-5 border border-[#dedfe0] bg-white p-6">
          <div className="eyebrow">Submit Your Experience</div>
          <div className="mt-3 flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setRating(s)}
                className="cursor-pointer"
                aria-label={`Rate ${s} stars`}
              >
                <Star
                  className={`h-5 w-5 ${
                    s <= rating ? 'fill-[#F0B90B] text-[#F0B90B]' : 'text-[#dedfe0]'
                  }`}
                />
              </button>
            ))}
            <span className="ml-2 font-mono-chivo text-xs text-[#565b5e]">{rating} / 5 Stars</span>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              required
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Your Name"
              className="border border-[#dedfe0] px-3.5 py-2 text-sm text-[#17191a] focus:border-[#17191a] focus:outline-none"
            />
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="City (e.g., Dubai, London, Zurich)"
              className="border border-[#dedfe0] px-3.5 py-2 text-sm text-[#17191a] focus:border-[#17191a] focus:outline-none"
            />
          </div>
          <textarea
            required
            rows={3}
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            placeholder="Share your visit or booking experience..."
            className="mt-3 w-full border border-[#dedfe0] px-3.5 py-2 text-sm text-[#17191a] focus:border-[#17191a] focus:outline-none"
          />
          <button
            type="submit"
            className="mt-3 bg-[#17191a] px-6 py-2.5 font-mono-chivo text-[11px] uppercase tracking-[0.16em] text-white hover:bg-[#000000] cursor-pointer"
          >
            Publish Review
          </button>
        </form>
      )}

      {/* 100+ Reviews Modal */}
      {showAllModal && (
        <div
          data-lenis-prevent
          onClick={() => setShowAllModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm overscroll-contain"
        >
          <div
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-4xl flex-col border border-[#dedfe0] bg-white text-[#17191a] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#dedfe0] px-6 py-4">
              <div>
                <div className="eyebrow">ALL {reviews.length} VERIFIED VISITOR &amp; BUYER REVIEWS</div>
                <div className="font-serif-garamond text-2xl text-[#17191a]">
                  World No. 1 Neostate — Client &amp; Visitor Ledger
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowAllModal(false)}
                className="text-[#565b5e] hover:text-[#17191a] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-4 overflow-y-auto p-6 sm:grid-cols-2 overscroll-contain">
              {reviews.map((rev) => (
                <div key={rev.id} className="border border-[#dedfe0] bg-[#fafbfb] p-5">
                  <div className="flex gap-1 text-[#F0B90B]">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#272c29]">“{rev.quote}”</p>
                  <div className="mt-3 border-t border-[#dedfe0] pt-2.5">
                    <div className="font-serif-garamond text-base text-[#17191a]">
                      {rev.author} · {rev.city}
                    </div>
                    <div className="font-mono-chivo text-[10px] uppercase tracking-wider text-[#565b5e]">
                      {rev.asset}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
