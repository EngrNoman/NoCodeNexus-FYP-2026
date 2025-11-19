import React, { forwardRef } from "react";
import logolight from "../assets/images/NewLogo.JPG";
import { navbarLinks } from "../components/index.jsx";
import PropTypes from "prop-types";
import { cn } from "../utils/cn.js";
import { NavLink } from "react-router-dom";

export const SideBar = forwardRef(({ collapsed }, ref) => {
  return (
   <aside
  ref={ref}
  className={cn(
    "fixed z-[100] flex h-full w-[180px] flex-col transition-[width,left,background-color,border] duration-300 ease-in-out",
    "bg-lightBg text-primary",
    collapsed ? "md:w-[60px] md:items-center" : "md:w-[200px]",
    collapsed ? "max-md:-left-full" : "max-md:left-0"
  )}
>
      {/* Logo Section */}
      <div className="flex items-center gap-x-2 px-4 py-6">
        <img src={logolight} alt="logo" className="w-10 h-10 rounded-full" />
        {!collapsed && (
          <p className="text-lg font-bold tracking-wide text-primary">Prepixus</p>
        )}
      </div>

      {/* Sidebar Menu */}
      <div className="flex flex-col gap-y-2 overflow-y-auto px-2 pb-6 [scrollbar-width:_thin]">
        {navbarLinks.map((link) => (
          <NavLink
            key={link.label}
            to={link.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-x-2 px-3 py-2 rounded-md transition-colors",
                collapsed ? "justify-center" : "",
                "hover:bg-primary/10",
                isActive
                  ? "bg-primary/20 text-primary font-medium"
                  : "text-primary/80"
              )
            }
          >
            <link.icon size={22} className="flex-shrink-0" />
            {!collapsed && <p>{link.label}</p>}
          </NavLink>
        ))}
      </div>
    </aside>
  );
});

SideBar.displayName = "SideBar";
SideBar.propTypes = {
  collapsed: PropTypes.bool,
};
