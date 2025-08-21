import React from 'react';
import PropTypes from 'prop-types';
import { ChevronsLeft } from 'lucide-react';

export const Header = ({ collapsed, setCollapsed }) => {
  return (
    <header className="relative z-10 flex h-[55px] items-center justify-between bg-white px-4 shadow-md dark:bg-slate-900">
      
      {/* Left: Chevron button */}
      <div className="flex items-center gap-x-3">
        <button
          className="btn-ghost size-10"
          onClick={() => setCollapsed(!collapsed)}
        >
          <ChevronsLeft className={`${collapsed ? 'rotate-180' : ''} transition-transform`} />
        </button>
      </div>

      {/* Center: Tagline */}
      <div className="absolute left-1/2 transform -translate-x-1/2 text-center px-2 text-sm font-medium text-gray-800 dark:text-white md:flex md:w-auto">
        NoCodeNexus turns AI-driven research task guidance!
      </div>
    </header>
  );
};

Header.propTypes = {
  collapsed: PropTypes.bool,
  setCollapsed: PropTypes.func,
};
