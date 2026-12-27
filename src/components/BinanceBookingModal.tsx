import React from 'react';
import { X } from 'lucide-react';
import { PrexisCountryPortal } from './PrexisCountryPortal';

interface BinanceBookingModalProps {
  open: boolean;
  onClose: () => void;
  plotId?: string;
  sector?: string;
  sqm?: number;
  customTitle?: string;
  customDepositUsdt?: number;
  fullPriceLabel?: string;
}

export const BinanceBookingModal: React.FC<BinanceBookingModalProps> = ({
  open,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div
      data-lenis-prevent
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm overscroll-contain"
    >
      <div
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-[720px] overflow-y-auto bg-[#F4F5F7] shadow-2xl overscroll-contain"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking portal"
          className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#17191a] shadow hover:bg-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <PrexisCountryPortal />
      </div>
    </div>
  );
};
