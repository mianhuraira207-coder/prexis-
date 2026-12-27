import React, { useState, useMemo } from 'react';
import {
  User,
  CreditCard,
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  FileCheck2,
  Lock,
  Copy,
  Check,
  Printer,
  RotateCcw,
} from 'lucide-react';

export interface PrexisBookingPayload {
  bookingId: string;
  fullName: string;
  passportNumber: string;
  phone: string;
  email: string;
  deliveryAddress: string;
  bookingOption: '30% Booking Deposit' | '100% Full Payment';
  paymentMethod: 'Binance Pay' | 'Payoneer';
  txReference: string;
  deadlineIso: string;
  createdAt: string;
}

export interface PrexisCountryPortalProps {
  onSubmitBooking?: (payload: PrexisBookingPayload) => Promise<void> | void;
}

const BINANCE_PAY_ID =
  (import.meta.env.VITE_BINANCE_PAY_ID as string | undefined) || 'PRX-BINANCE-PAY';
const PAYONEER_ACCOUNT = 'payments@praxisnation.com';
const STORAGE_KEY = 'prexis_country_bookings_v1';

export const PrexisCountryPortal: React.FC<PrexisCountryPortalProps> = ({
  onSubmitBooking,
}) => {
  const [fullName, setFullName] = useState('');
  const [passportNumber, setPassportNumber] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [bookingOption, setBookingOption] = useState<
    '30% Booking Deposit' | '100% Full Payment' | ''
  >('30% Booking Deposit');
  const [paymentMethod, setPaymentMethod] = useState<'Binance Pay' | 'Payoneer' | ''>(
    'Binance Pay'
  );
  const [txReference, setTxReference] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState<PrexisBookingPayload | null>(null);

  const deadlineFormatted = useMemo(() => {
    const d = new Date(Date.now() + 24 * 60 * 60 * 1000);
    return d.toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }, []);

  const handleCopy = (val: string) => {
    navigator.clipboard?.writeText(val);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (
      !fullName.trim() ||
      !phone.trim() ||
      !email.trim() ||
      !deliveryAddress.trim() ||
      !bookingOption ||
      !paymentMethod
    ) {
      setError('Please complete all required fields, booking option, and payment method.');
      return;
    }

    const payload: PrexisBookingPayload = {
      bookingId: `PRX-BK-${Math.floor(100000 + Math.random() * 899999)}`,
      fullName: fullName.trim(),
      passportNumber: passportNumber.trim() || 'Provided Post-Deposit',
      phone: phone.trim(),
      email: email.trim(),
      deliveryAddress: deliveryAddress.trim(),
      bookingOption,
      paymentMethod,
      txReference: txReference.trim() || 'PENDING-24H-SETTLEMENT',
      deadlineIso: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      localStorage.setItem(STORAGE_KEY, JSON.stringify([payload, ...existing]));
    } catch {
      // ignore storage errors
    }

    if (onSubmitBooking) {
      await onSubmitBooking(payload);
    }

    setReceipt(payload);
  };

  const handleReset = () => {
    setReceipt(null);
    setTxReference('');
    setError('');
  };

  return (
    <div className="w-full bg-[#F4F5F7] py-8 px-4 text-[#17191a]">
      <div className="mx-auto max-w-[680px] overflow-hidden rounded-sm border border-[#d6d9de] bg-white shadow-xl">
        {/* Top Navy Header + Emblem */}
        <div className="bg-[#12355B] px-6 pt-8 pb-6 text-center text-white border-b-2 border-[#D4AF37]">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#0B223C] shadow-md">
            <span className="font-serif text-3xl font-bold text-[#D4AF37]">X</span>
          </div>
          <div className="mt-2 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#E6C667]">
            PREXIS COUNTRY • OFFICIAL BOOKING &amp; RESERVATION SYSTEM
          </div>
          <h1 className="mt-2 text-3xl font-bold uppercase tracking-[0.14em] text-[#E6C667] sm:text-4xl">
            PREXIS COUNTRY
          </h1>
          <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-white/90">
            RESERVATION &amp; BOOKING PORTAL - SERIOUS APPLICANTS ONLY
          </p>
        </div>

        {/* Full-Width 24-Hour Banner */}
        <div className="bg-[#12355B] px-4 py-2.5 text-center border-b border-[#D4AF37]/60">
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E6C667]">
            IMPORTANT: SECURE YOUR BOOKING WITHIN 24 HOURS
          </span>
        </div>

        {/* Key Policy: 3 Gold-Bordered Cream Cards */}
        <div className="bg-[#12355B]/5 px-6 py-5 border-b border-[#e2e5ea]">
          <div className="mb-3 text-center text-[11px] font-bold uppercase tracking-[0.2em] text-[#12355B]">
            KEY POLICY
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded border border-[#D4AF37] bg-[#FAF0D7] p-3.5 text-center">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#12355B]">
                STEP 1:
              </div>
              <div className="mt-1 text-xs font-bold uppercase text-[#17191a]">
                30% DEPOSIT TO CONFIRM BOOKING
              </div>
              <div className="mt-1 text-[11px] text-[#383b3d]">
                Or select 100% Full Payment Option Available
              </div>
            </div>

            <div className="rounded border border-[#D4AF37] bg-[#FAF0D7] p-3.5 text-center">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#12355B]">
                STEP 2:
              </div>
              <div className="mt-1 text-xs font-bold uppercase text-[#17191a]">
                BOOKING CONFIRMED WITHIN 24 HOURS
              </div>
            </div>

            <div className="rounded border border-[#D4AF37] bg-[#FAF0D7] p-3.5 text-center">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#12355B]">
                STEP 3:
              </div>
              <div className="mt-1 text-xs font-bold uppercase text-[#17191a]">
                PAPERS AUTOMATICALLY DELIVERED TO YOUR HOME ADDRESS WITHIN 24 HOURS
              </div>
            </div>
          </div>
        </div>

        {/* Main Form or Confirmation Receipt */}
        <div className="p-6 sm:p-8">
          {receipt ? (
            <div className="space-y-5">
              <div className="border-b border-[#e2e5ea] pb-4 text-center">
                <ShieldCheck className="mx-auto h-10 w-10 text-emerald-700" />
                <h2 className="mt-2 text-xl font-bold uppercase tracking-wider text-[#12355B]">
                  OFFICIAL CONFIRMATION RECEIPT
                </h2>
                <p className="mt-1 text-xs text-[#565b5e]">
                  Booking ID: <strong className="text-[#17191a]">{receipt.bookingId}</strong>
                </p>
              </div>

              <div className="space-y-2 border border-[#d6d9de] bg-[#FAF0D7]/40 p-4 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#565b5e]">Applicant Name:</span>
                  <strong className="text-[#17191a]">{receipt.fullName}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#565b5e]">Passport Number:</span>
                  <strong className="text-[#17191a]">{receipt.passportNumber}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#565b5e]">Phone / WhatsApp:</span>
                  <strong className="text-[#17191a]">{receipt.phone}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#565b5e]">Email:</span>
                  <strong className="text-[#17191a]">{receipt.email}</strong>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="shrink-0 text-[#565b5e]">Delivery Address:</span>
                  <strong className="text-right text-[#17191a]">{receipt.deliveryAddress}</strong>
                </div>
                <div className="flex justify-between border-t border-[#e2e5ea] pt-2">
                  <span className="text-[#565b5e]">Booking Option:</span>
                  <strong className="text-[#12355B]">{receipt.bookingOption}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#565b5e]">Payment Method:</span>
                  <strong className="text-[#12355B]">{receipt.paymentMethod}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#565b5e]">Reference / TxID:</span>
                  <strong className="text-[#17191a]">{receipt.txReference}</strong>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex items-center justify-center gap-2 border border-[#12355B] bg-white py-3 text-xs font-bold uppercase tracking-wider text-[#12355B] hover:bg-[#12355B] hover:text-white cursor-pointer"
                >
                  <Printer className="h-4 w-4" />
                  <span>Download / Print Receipt</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex items-center justify-center gap-2 bg-[#12355B] py-3 text-xs font-bold uppercase tracking-wider text-[#E6C667] hover:bg-[#0d2846] cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>New Reservation</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="text-center">
                <h2 className="text-base font-bold uppercase tracking-[0.16em] text-[#12355B]">
                  BOOKING &amp; RESERVATION FORM
                </h2>
              </div>

              {error && (
                <div className="border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs text-red-800">
                  {error}
                </div>
              )}

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#12355B]">
                    Full Name (as per Passport)
                  </label>
                  <div className="relative mt-1">
                    <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777a7c]" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full rounded-sm border border-[#cfd4da] bg-[#fafbfb] py-2 pl-9 pr-3 text-sm focus:border-[#12355B] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#12355B]">
                    Passport Number (Optional)
                  </label>
                  <div className="relative mt-1">
                    <CreditCard className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777a7c]" />
                    <input
                      type="text"
                      value={passportNumber}
                      onChange={(e) => setPassportNumber(e.target.value)}
                      placeholder="Optional at checkout"
                      className="w-full rounded-sm border border-[#cfd4da] bg-[#fafbfb] py-2 pl-9 pr-3 text-sm focus:border-[#12355B] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#12355B]">
                    Phone / WhatsApp
                  </label>
                  <div className="relative mt-1">
                    <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777a7c]" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 234 567 8900"
                      className="w-full rounded-sm border border-[#cfd4da] bg-[#fafbfb] py-2 pl-9 pr-3 text-sm focus:border-[#12355B] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#12355B]">
                    Email Address
                  </label>
                  <div className="relative mt-1">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777a7c]" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-sm border border-[#cfd4da] bg-[#fafbfb] py-2 pl-9 pr-3 text-sm focus:border-[#12355B] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#12355B]">
                  Home / Delivery Address (Documents will be delivered here automatically)
                </label>
                <div className="relative mt-1">
                  <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777a7c]" />
                  <input
                    type="text"
                    required
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Street, City, Postal Code, Country"
                    className="w-full rounded-sm border border-[#cfd4da] bg-[#fafbfb] py-2 pl-9 pr-3 text-sm focus:border-[#12355B] focus:outline-none"
                  />
                </div>
              </div>

              {/* Select Booking Option */}
              <div className="pt-1">
                <div className="text-xs font-semibold text-[#12355B]">Select Booking Option</div>
                <div className="mt-1.5 grid gap-3 sm:grid-cols-2">
                  {(['30% Booking Deposit', '100% Full Payment'] as const).map((opt) => (
                    <label
                      key={opt}
                      className={`flex items-center gap-2.5 rounded-sm border px-3.5 py-2.5 text-xs font-semibold cursor-pointer ${
                        bookingOption === opt
                          ? 'border-[#12355B] bg-[#FAF0D7] text-[#12355B]'
                          : 'border-[#cfd4da] bg-white text-[#383b3d]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={bookingOption === opt}
                        onChange={() => setBookingOption(opt)}
                        className="h-4 w-4 accent-[#12355B]"
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
                {bookingOption && (
                  <div className="mt-2 rounded-sm bg-[#F4F5F7] px-3 py-1.5 text-[11px] text-[#12355B]">
                    Selected: <strong>{bookingOption}</strong> · 24h Deadline:{' '}
                    <strong>{deadlineFormatted}</strong>
                  </div>
                )}
              </div>

              {/* Payment Method */}
              <div>
                <div className="text-xs font-semibold text-[#12355B]">Payment Method</div>
                <div className="mt-1.5 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('Binance Pay')}
                    className={`rounded-sm border-2 py-2.5 text-xs font-bold uppercase tracking-wider cursor-pointer ${
                      paymentMethod === 'Binance Pay'
                        ? 'border-[#D4AF37] bg-[#FAF0D7] text-[#12355B]'
                        : 'border-[#D4AF37]/60 bg-white text-[#17191a]'
                    }`}
                  >
                    Binance Pay
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('Payoneer')}
                    className={`rounded-sm border-2 py-2.5 text-xs font-bold uppercase tracking-wider cursor-pointer ${
                      paymentMethod === 'Payoneer'
                        ? 'border-[#FF4800] bg-[#FFF5F0] text-[#17191a]'
                        : 'border-[#cfd4da] bg-white text-[#17191a]'
                    }`}
                  >
                    Payoneer
                  </button>
                </div>

                {/* Inline Payment Box */}
                {paymentMethod === 'Binance Pay' && (
                  <div className="mt-3 rounded-sm border border-[#D4AF37] bg-[#FAF0D7]/50 p-3.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#12355B]">
                        Official Binance Pay ID: <strong>{BINANCE_PAY_ID}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(BINANCE_PAY_ID)}
                        className="inline-flex items-center gap-1 border border-[#12355B] bg-white px-2.5 py-1 text-[10px] font-bold uppercase text-[#12355B] cursor-pointer"
                      >
                        {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                        <span>{copied ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <input
                      type="text"
                      value={txReference}
                      onChange={(e) => setTxReference(e.target.value)}
                      placeholder="Optional: Paste Binance Tx / Reference ID"
                      className="mt-2.5 w-full rounded-sm border border-[#cfd4da] bg-white px-3 py-2 text-xs focus:border-[#12355B] focus:outline-none"
                    />
                  </div>
                )}

                {paymentMethod === 'Payoneer' && (
                  <div className="mt-3 rounded-sm border border-[#FF4800]/50 bg-[#FFF5F0] p-3.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#17191a]">
                        Payoneer Checkout: <strong>{PAYONEER_ACCOUNT}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(PAYONEER_ACCOUNT)}
                        className="inline-flex items-center gap-1 border border-[#FF4800] bg-white px-2.5 py-1 text-[10px] font-bold uppercase text-[#17191a] cursor-pointer"
                      >
                        {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                        <span>{copied ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <input
                      type="text"
                      value={txReference}
                      onChange={(e) => setTxReference(e.target.value)}
                      placeholder="Optional: Paste Payoneer Reference ID"
                      className="mt-2.5 w-full rounded-sm border border-[#cfd4da] bg-white px-3 py-2 text-xs focus:border-[#FF4800] focus:outline-none"
                    />
                  </div>
                )}
              </div>

              {/* Notice & Primary CTA */}
              <div className="pt-2 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#17191a]">
                  PAYMENT REQUIREMENT: MUST BE PAID WITHIN 24 HOURS TO PREVENT AUTOMATIC CANCELLATION
                </p>
                <button
                  type="submit"
                  className="mt-3 w-full rounded-sm border border-[#D4AF37] bg-[#12355B] py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#E6C667] shadow-md transition-colors hover:bg-[#0d2846] cursor-pointer"
                >
                  CONFIRM BOOKING &amp; SUBMIT RESERVATION
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Bottom 4-Column Dark Navy Trust Strip */}
        <div className="grid grid-cols-2 gap-3 bg-[#12355B] px-5 py-4 text-[11px] font-medium text-white sm:grid-cols-4 border-t-2 border-[#D4AF37]">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0 text-[#E6C667]" />
            <span>24-Hour Document Delivery</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#E6C667]" />
            <span>100% Guaranteed Processing</span>
          </div>
          <div className="flex items-center gap-2">
            <FileCheck2 className="h-4 w-4 shrink-0 text-[#E6C667]" />
            <span>Official Visa &amp; Travel Papers</span>
          </div>
          <div className="flex items-center gap-2">
            <Lock className="h-4 w-4 shrink-0 text-[#E6C667]" />
            <span>Secure Global Payment</span>
          </div>
        </div>
      </div>
    </div>
  );
};
