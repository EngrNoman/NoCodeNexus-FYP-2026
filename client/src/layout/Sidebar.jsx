import React, { forwardRef, useState } from "react";
import logolight from "../assets/images/unnamed.png.PNG";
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
        "fixed z-[100] flex h-full w-[240px] flex-col overflow-x-hidden transition-[width,left,background-color,border] duration-300 ease-in-out",
        "bg-darkblue text-white", // ✅ Theme color
        collapsed ? "md:w-[70px] md:items-center" : "md:w-[240px]",
        collapsed ? "max-md:-left-full" : "max-md:left-0"
      )}
    >
      {/* Logo Section */}
      <div className="flex items-center gap-x-2 px-4 py-9">
        <img src={logolight} alt="logo" className="w-10 h-10" />
        {!collapsed && (
          <p className="text-lg font-bold tracking-wide text-white">
            Prepixus
          </p>
      
        )}
      </div>

      {/* Sidebar Menu */}
      <div className="flex w-full flex-col gap-y-4 overflow-y-auto overflow-x-hidden px-3 pb-6 [scrollbar-width:_thin]">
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
                  "flex items-center justify-between w-full px-2 py-2 text-sm font-semibold text-white/80 hover:text-white transition-colors",
                  collapsed && "md:w-[45px] md:justify-center"
                )}
              >
                <span className="text-base">{navbarLink.title}</span>
                {!collapsed &&
                  (isOpen ? (
                    <ChevronDown size={16} className="text-white/70" />
                  ) : (
                    <ChevronRight size={16} className="text-white/70" />
                  ))}
              </button>

              {/* Dropdown Links */}
              {isOpen && (
                <div className="ml-4 mt-1 flex flex-col gap-y-2">
                  {navbarLink.links.map((link) => (
                    <NavLink
                      key={link.label}
                      to={link.path}
                      className={({ isActive }) =>
                        cn(
                          "sidebar-item flex items-center gap-x-2 px-2 py-1 rounded-md transition-colors",
                          "hover:bg-white/10", // ✅ Subtle hover
                          isActive ? "bg-white/20 text-white font-medium" : "text-white/80",
                          collapsed && "md:w-[45px] md:justify-center"
                        )
                      }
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
