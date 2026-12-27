import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#dedfe0] bg-white px-[4.5%] py-14 text-[#17191a]">
      <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
          {/* Stylized Garamond X / Praxis Emblem */}
          <Link
            to="/"
            aria-label="Praxis home"
            className="font-serif-garamond text-3xl font-normal tracking-tight text-[#17191a] mr-4"
          >
            X
          </Link>

          <a href="/#digital-nation" className="text-[13px] text-[#565b5e] hover:text-[#17191a]">
            Neostate
          </a>
          <Link to="/neighborhood" className="text-[13px] text-[#565b5e] hover:text-[#17191a]">
            City
          </Link>
          <a href="/#governments" className="text-[13px] text-[#565b5e] hover:text-[#17191a]">
            Embassies
          </a>
          <a href="/#residences" className="text-[13px] text-[#565b5e] hover:text-[#17191a]">
            Residences
          </a>
          <a href="/#people" className="text-[13px] text-[#565b5e] hover:text-[#17191a]">
            Life in Praxis
          </a>
          <a href="/#membership" className="text-[13px] text-[#565b5e] hover:text-[#17191a]">
            Membership
          </a>
          <a href="/#development" className="text-[13px] text-[#565b5e] hover:text-[#17191a]">
            Development
          </a>
          <a href="/#governments" className="text-[13px] text-[#565b5e] hover:text-[#17191a]">
            Governments
          </a>
          <a href="/#news" className="text-[13px] text-[#565b5e] hover:text-[#17191a]">
            News
          </a>
          <a href="/#ideas" className="text-[13px] text-[#565b5e] hover:text-[#17191a]">
            Content
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-[12px] text-[#565b5e]">
          <span>Rambla Costanera, +Colonia, Colonia del Sacramento, Uruguay</span>
          <span>·</span>
          <span>concierge@praxisnation.com</span>
          <span>·</span>
          <Link to="/agreement" className="hover:text-[#17191a]">
            Charter &amp; Escrow Agreement
          </Link>
          <Link to="/agent" className="hover:text-[#17191a]">
            Admissions Agent
          </Link>
          <Link to="/app" className="hover:text-[#17191a]">
            app.prx.city
          </Link>
        </div>
      </div>
    </footer>
  );
};
