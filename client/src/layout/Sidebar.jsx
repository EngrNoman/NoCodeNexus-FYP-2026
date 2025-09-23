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
        "fixed z-[100] flex h-full w-[240px] flex-col transition-[width,left,background-color,border] duration-300 ease-in-out",
        "bg-darkblue text-white", // ✅ Theme
        collapsed ? "md:w-[70px] md:items-center" : "md:w-[240px]",
        collapsed ? "max-md:-left-full" : "max-md:left-0"
      )}
    >
      {/* Logo Section */}
      <div className="flex items-center gap-x-2 px-4 py-6">
        <img src={logolight} alt="logo" className="w-10 h-10" />
        {!collapsed && (
          <p className="text-lg font-bold tracking-wide text-white">Prepixus</p>
        )}
      </div>

      {/* Sidebar Menu */}
      <div className="flex flex-col gap-y-2 overflow-y-auto px-2 pb-6 [scrollbar-width:_thin]">
        {navbarLinks.map((navbarLink) => {
          const isOpen = openGroups[navbarLink.title];

          return (
            <div
              key={navbarLink.title}
              className="sidebar-group"
            >
              {/* Group Title */}
              <button
                onClick={() => !collapsed && toggleGroup(navbarLink.title)} // ✅ disable toggle in collapsed mode
                className={cn(
                  "flex items-center justify-between w-full px-2 py-2 text-sm font-semibold text-white/80 hover:text-white transition-colors rounded-md",
                  collapsed && "justify-center"
                )}
              >
                {!collapsed && <span className="text-base">{navbarLink.title}</span>}
                {!collapsed &&
                  (isOpen ? (
                    <ChevronDown size={16} className="text-white/70" />
                  ) : (
                    <ChevronRight size={16} className="text-white/70" />
                  ))}
              </button>

              {/* Dropdown Links */}
              {!collapsed && isOpen && (
                <div className="ml-3 mt-1 flex flex-col gap-y-2">
                  {navbarLink.links.map((link) => (
                    <NavLink
                      key={link.label}
                      to={link.path}
                      className={({ isActive }) =>
                        cn(
                          "flex items-center gap-x-2 px-2 py-1 rounded-md transition-colors",
                          "hover:bg-white/10",
                          isActive
                            ? "bg-white/20 text-white font-medium"
                            : "text-white/80"
                        )
                      }
                    >
                      <link.icon size={22} className="flex-shrink-0" />
                      {!collapsed && <p>{link.label}</p>}
                    </NavLink>
                  ))}
                </div>
              )}

              {/* Collapsed Mode Links (icons only) */}
              {collapsed && (
                <div className="flex flex-col items-center gap-y-3 mt-1">
                  {navbarLink.links.map((link) => (
                    <NavLink
                      key={link.label}
                      to={link.path}
                      className={({ isActive }) =>
                        cn(
                          "flex items-center justify-center w-[45px] h-[45px] rounded-lg transition-colors",
                          "hover:bg-white/10",
                          isActive
                            ? "bg-white/20 text-white font-medium"
                            : "text-white/80"
                        )
                      }
                    >
                      <link.icon size={22} />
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
