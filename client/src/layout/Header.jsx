import React from 'react';
import PropTypes from 'prop-types';
import { ChevronsLeft } from 'lucide-react';

export const Header = ({ collapsed, setCollapsed }) => {
  return (
    <header
      className="relative z-10 flex h-[55px] items-center justify-between
                 bg-lightBg/70 backdrop-blur-md
                 px-4 shadow-sm border-b border-borderLight"
    >
      {/* Left: Chevron button */}
      <div className="flex items-center gap-x-3">
        <button
          className="flex items-center justify-center w-10 h-10 rounded-xl
                     hover:bg-primary/10 transition"
          onClick={() => setCollapsed(!collapsed)}
        >
          <ChevronsLeft
            className={`${collapsed ? 'rotate-180' : ''} transition-transform text-primary`}
          />
        </button>
      </div>

      {/* Center: Tagline */}
      <div
        className="absolute left-1/2 transform -translate-x-1/2 text-center
                   px-2 text-sm italic font-medium text-primaryHover
                   md:flex md:w-auto"
      >
        NoCodeNexus — From data to decisions without coding.
      </div>
    </header>
  );
};

Header.propTypes = {
  collapsed: PropTypes.bool,
  setCollapsed: PropTypes.func,
};
