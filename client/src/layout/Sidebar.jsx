import React, { forwardRef, useState } from "react";
import logolight from "../assets/images/unnamed.png";
import { navbarLinks } from "../components/index.jsx";
import PropTypes from "prop-types";
import { cn } from "../utils/cn.js";
import { NavLink } from "react-router-dom";
import { ChevronDown, ChevronRight } from "lucide-react";

export const SideBar = forwardRef(({ collapsed }, ref) => {
  const [openGroups, setOpenGroups] = useState({});

  const toggleGroup = (title) => {
    setOpenGroups((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  return (
    <aside
      ref={ref}
      className={cn(
        "fixed z-[100] flex h-full w-[240px] flex-col overflow-x-hidden border-r border-slate-300 bg-white transition-[width,left,background-color,border] duration-300 ease-in-out dark:border-slate-700 dark:bg-slate-900",
        collapsed ? "md:w-[70px] md:items-center" : "md:w-[240px]",
        collapsed ? "max-md:-left-full" : "max-md:left-0"
      )}
    >
      {/* Logo Section */}
      <div className="flex w-20 h-20 gap-x-0 p-1">
        <img src={logolight} alt="logoipsum" className="dark:hidden" />
        {!collapsed && (
          <p className="text-lg font-medium text-slate-900 transition-colors dark:text-slate-50 mt-5">
            NoCodeNexus
          </p>
        )}
      </div>

      {/* Sidebar Menu */}
      <div className="flex w-full flex-col gap-y-4 overflow-y-auto overflow-x-hidden p-3 [scrollbar-width:_thin]">
        {navbarLinks.map((navbarLink) => {
          const isOpen = openGroups[navbarLink.title];
          return (
            <div
              key={navbarLink.title}
              className={cn("sidebar-group", collapsed && "md:items-center")}
            >
              {/* Group Title with Chevron */}
              <button
                onClick={() => toggleGroup(navbarLink.title)}
                className={cn(
                  "flex items-center justify-between w-full px-2 py-2 text-sm font-semibold text-slate-600 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white transition-colors",
                  collapsed && "md:w-[45px] md:justify-center"
                )}
              >
                <span>{navbarLink.title}</span>
                {!collapsed &&
                  (isOpen ? (
                    <ChevronDown size={16} />
                  ) : (
                    <ChevronRight size={16} />
                  ))}
              </button>

              {/* Dropdown Links */}
              {isOpen && (
                <div className="ml-4 mt-1 flex flex-col gap-y-2">
                  {navbarLink.links.map((link) => (
                    <NavLink
                      key={link.label}
                      to={link.path}
                      className={cn(
                        "sidebar-item flex items-center gap-x-2 px-2 py-1 rounded-md hover:bg-slate-200 dark:hover:bg-slate-800",
                        collapsed && "md:w-[45px] md:justify-center"
                      )}
                    >
                      <link.icon size={22} className="flex-shrink-0" />
                      {!collapsed && (
                        <p className="whitespace-nowrap">{link.label}</p>
                      )}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
});

SideBar.displayName = "SideBar";
SideBar.propTypes = {
  collapsed: PropTypes.bool,
};
