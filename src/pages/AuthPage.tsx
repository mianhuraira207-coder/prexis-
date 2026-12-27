import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { X, Search, ChevronUp, ChevronDown, Check } from 'lucide-react';
import { usePraxis } from '../context/PraxisContext';
import { COUNTRIES, type CountryCode } from '../data/countries';

export const AuthPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialMode = searchParams.get('mode') === 'signin' ? 'signin' : 'signup';
  const [mode, setMode] = useState<'signup' | 'signin'>(initialMode);

  const { createAccount, signIn } = usePraxis();
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState('');
  const [surname, setSurname] = useState('');
  const [email, setEmail] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<CountryCode>(COUNTRIES[0]);
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [countryQuery, setCountryQuery] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [ctmAgreed, setCtmAgreed] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showCtmModal, setShowCtmModal] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCountryDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredCountries = COUNTRIES.filter(
    (c) =>
      c.name.toLowerCase().includes(countryQuery.toLowerCase()) ||
      c.code.includes(countryQuery)
  );

  const canCreate =
    firstName.trim() !== '' &&
    surname.trim() !== '' &&
    email.trim() !== '' &&
    password.trim().length >= 4 &&
    ctmAgreed;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      if (mode === 'signup') {
        if (!canCreate) {
          setError('Please complete all required fields and agree to the Commitment to Move terms.');
          setSubmitting(false);
          return;
        }
        const res = await createAccount({
          firstName: firstName.trim(),
          surname: surname.trim(),
          email: email.trim(),
          phoneCode: selectedCountry.code,
          phone: phone.trim(),
          password,
          ctmAgreed,
        });
        if (!res.ok) {
          setError(res.error || 'Could not create account.');
          setSubmitting(false);
          return;
        }
        navigate('/app');
      } else {
        const res = await signIn(email.trim(), password);
        if (!res.ok) {
          setError(res.error || 'Sign in failed.');
          setSubmitting(false);
          return;
        }
        navigate('/app');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-94px)] bg-white px-6 py-14 text-[#17191a]">
      <div className="mx-auto max-w-[440px]">
        <div className="text-center">
          <div className="inline-flex items-center justify-center font-serif-garamond text-5xl tracking-[0.06em] text-[#17191a] select-none">
            <span>PRA</span>
            <span className="relative inline-block mx-0.5">
              X
              <span
                className="pointer-events-none absolute left-1/2 top-1/2 h-[125%] w-[1.5px] -translate-x-1/2 -translate-y-1/2 rotate-[34deg] bg-[#17191a]"
                aria-hidden="true"
              />
            </span>
            <span>IS</span>
          </div>

          <h1 className="mt-5 font-mono-chivo text-[13px] uppercase tracking-[0.22em] text-[#17191a]">
            {mode === 'signup' ? 'CREATE YOUR ACCOUNT.' : 'SIGN IN TO PRAXIS.'}
          </h1>
        </div>

        {error && (
          <div className="mt-6 border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-800">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          {mode === 'signup' && (
            <>
              <div>
                <label className="block font-mono-chivo text-[10px] uppercase tracking-[0.18em] text-[#565b5e]">
                  FIRST NAME
                </label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="First name"
                  required
                  className="mt-1.5 w-full border border-[#dedfe0] bg-white px-3.5 py-2.5 text-sm text-[#17191a] placeholder-[#a1a4a6] focus:border-[#17191a] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono-chivo text-[10px] uppercase tracking-[0.18em] text-[#565b5e]">
                  SURNAME
                </label>
                <input
                  type="text"
                  value={surname}
                  onChange={(e) => setSurname(e.target.value)}
                  placeholder="Surname"
                  required
                  className="mt-1.5 w-full border border-[#dedfe0] bg-white px-3.5 py-2.5 text-sm text-[#17191a] placeholder-[#a1a4a6] focus:border-[#17191a] focus:outline-none"
                />
                <p className="mt-2 text-[12px] leading-relaxed text-[#777a7c]">
                  Your real name is for your application. Before you join the lobby you&apos;ll choose the display name other applicants see.
                </p>
              </div>
            </>
          )}

          <div>
            <label className="block font-mono-chivo text-[10px] uppercase tracking-[0.18em] text-[#565b5e]">
              EMAIL
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="mt-1.5 w-full border border-[#dedfe0] bg-white px-3.5 py-2.5 text-sm text-[#17191a] placeholder-[#a1a4a6] focus:border-[#17191a] focus:outline-none"
            />
            <p className="mt-1.5 text-[12px] text-[#777a7c]">
              You&apos;ll confirm this address after signing in.
            </p>
          </div>

          {mode === 'signup' && (
            <div ref={dropdownRef} className="relative">
              <label className="block font-mono-chivo text-[10px] uppercase tracking-[0.18em] text-[#565b5e]">
                PHONE
              </label>
              <div className="mt-1.5 flex border border-[#dedfe0] bg-[#fafbfb]">
                <button
                  type="button"
                  onClick={() => setCountryDropdownOpen((o) => !o)}
                  className="flex items-center gap-1.5 border-r border-[#dedfe0] bg-transparent px-3 py-2.5 text-sm text-[#17191a] hover:bg-[#f1f2f3] cursor-pointer"
                >
                  <span className="font-mono-chivo text-xs">{selectedCountry.code}</span>
                  {countryDropdownOpen ? (
                    <ChevronUp className="h-3.5 w-3.5 text-[#777a7c]" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5 text-[#777a7c]" />
                  )}
                </button>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(201) 555-0123"
                  className="flex-1 bg-transparent px-3.5 py-2.5 text-sm text-[#17191a] placeholder-[#a1a4a6] focus:outline-none"
                />
              </div>

              {/* Searchable 200+ Country Code Dropdown */}
              {countryDropdownOpen && (
                <div className="absolute bottom-full left-0 z-50 mb-1.5 w-72 border border-[#dedfe0] bg-white shadow-lg">
                  <div className="flex items-center gap-2 border-b border-[#dedfe0] px-3 py-2.5">
                    <Search className="h-3.5 w-3.5 text-[#777a7c]" />
                    <input
                      type="text"
                      value={countryQuery}
                      onChange={(e) => setCountryQuery(e.target.value)}
                      placeholder="Search..."
                      autoFocus
                      className="w-full text-sm text-[#17191a] placeholder-[#a1a4a6] focus:outline-none"
                    />
                  </div>
                  <div className="max-h-60 overflow-y-auto divide-y divide-[#f5f6f6]">
                    {filteredCountries.map((c) => {
                      const isSelected =
                        c.name === selectedCountry.name && c.code === selectedCountry.code;
                      return (
                        <button
                          key={`${c.name}-${c.code}`}
                          type="button"
                          onClick={() => {
                            setSelectedCountry(c);
                            setCountryDropdownOpen(false);
                            setCountryQuery('');
                          }}
                          className={`flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                            isSelected ? 'bg-[#f5f6f6] text-[#17191a]' : 'hover:bg-[#fafbfb]'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-10 font-mono-chivo text-xs text-[#777a7c]">
                              {c.code}
                            </span>
                            <span className="text-[#17191a]">{c.name}</span>
                          </div>
                          {isSelected && <Check className="h-3.5 w-3.5 text-[#17191a]" />}
                        </button>
                      );
                    })}
                    {filteredCountries.length === 0 && (
                      <div className="px-4 py-3 text-xs text-[#777a7c]">No matching countries</div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          <div>
            <label className="block font-mono-chivo text-[10px] uppercase tracking-[0.18em] text-[#565b5e]">
              PASSWORD
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={mode === 'signup' ? 'Create a password (min 4 chars)' : 'Enter your password'}
              required
              className="mt-1.5 w-full border border-[#dedfe0] bg-white px-3.5 py-2.5 text-sm text-[#17191a] placeholder-[#a1a4a6] focus:border-[#17191a] focus:outline-none"
            />
          </div>

          {mode === 'signup' && (
            <div className="border-t border-[#dedfe0] pt-5">
              <div className="font-mono-chivo text-[10px] uppercase tracking-[0.18em] text-[#17191a]">
                COMMITMENT TO MOVE
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-[#565b5e]">
                Commit to moving to a future Praxis city. Once accepted as a full member, receive priority consideration for residential opportunities over non-participants. No CTM payment is due now.
              </p>

              <button
                type="button"
                onClick={() => setShowCtmModal(true)}
                className="mt-3 text-link text-[13px] text-[#17191a] cursor-pointer"
              >
                Read CTM terms
              </button>

              <label className="mt-4 flex items-start gap-2.5 text-[13px] text-[#17191a] cursor-pointer">
                <input
                  type="checkbox"
                  checked={ctmAgreed}
                  onChange={(e) => setCtmAgreed(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#17191a]"
                />
                <span>I agree to the Commitment to Move participation terms.</span>
              </label>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting || (mode === 'signup' && !canCreate)}
            className={`w-full py-3.5 font-mono-chivo text-[11px] uppercase tracking-[0.2em] text-white transition-colors cursor-pointer ${
              !submitting && (mode === 'signin' || canCreate)
                ? 'bg-[#17191a] hover:bg-[#383b3d]'
                : 'bg-[#8e9092] cursor-not-allowed'
            }`}
          >
            {submitting
              ? 'PROCESSING...'
              : mode === 'signup'
              ? 'CREATE ACCOUNT'
              : 'SIGN IN'}
          </button>
        </form>

        <div className="mt-6 text-center text-[13px] text-[#565b5e]">
          {mode === 'signup' ? (
            <>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('signin');
                  setError('');
                }}
                className="font-mono-chivo text-[11px] uppercase tracking-[0.16em] text-[#17191a] hover:underline cursor-pointer"
              >
                SIGN IN
              </button>
            </>
          ) : (
            <>
              New to Praxis?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setError('');
                }}
                className="font-mono-chivo text-[11px] uppercase tracking-[0.16em] text-[#17191a] hover:underline cursor-pointer"
              >
                CREATE ACCOUNT
              </button>
            </>
          )}
        </div>

        <p className="mt-6 text-center text-[11.5px] leading-relaxed text-[#777a7c]">
          By creating an account you agree to our <span className="underline">Terms</span> and{' '}
          <span className="underline">Privacy Policy</span>, and to receive SMS notifications from Praxis. Message and data rates may apply.
        </p>
      </div>

      {showCtmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md border border-[#dedfe0] bg-white p-7 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#dedfe0] pb-3">
              <span className="font-mono-chivo text-xs uppercase tracking-[0.18em]">
                Commitment to Move (CTM) Terms
              </span>
              <button
                type="button"
                onClick={() => setShowCtmModal(false)}
                className="text-[#777a7c] hover:text-[#17191a]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#565b5e]">
              Your Commitment to Move indicates non-binding interest in relocating to a future Praxis physical settlement (such as +Colonia, Uruguay). No payment is due upon registration. Priority housing consideration is subject to membership acceptance and applicable national immigration requirements.
            </p>
            <button
              type="button"
              onClick={() => {
                setCtmAgreed(true);
                setShowCtmModal(false);
              }}
              className="mt-6 w-full bg-[#17191a] py-2.5 font-mono-chivo text-[11px] uppercase tracking-[0.18em] text-white"
            >
              Accept &amp; Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
