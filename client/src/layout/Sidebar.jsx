// components/SideBar.jsx
import React, { forwardRef } from "react";
import logolight from "../assets/images/NewLogo.JPG";
import { navbarLinks } from "../components/index.jsx";
import PropTypes from "prop-types";
import { cn } from "../utils/cn.js";
import { NavLink, useParams } from "react-router-dom";

export const SideBar = forwardRef(({ collapsed }, ref) => {
  const { fileId } = useParams();

  return (
    <aside
      ref={ref}
      className={cn(
        "fixed z-[100] flex h-full w-[180px] flex-col transition-[width,left,background-color,border] duration-300 ease-in-out",
        "bg-white text-gray-900 border-r border-gray-200",
        collapsed ? "md:w-[60px] md:items-center" : "md:w-[200px]",
        collapsed ? "max-md:-left-full" : "max-md:left-0"
      )}
    >
      {/* Logo Section */}
      <div className="flex items-center gap-x-2 px-4 py-6">
        <img src={logolight} alt="logo" className="w-10 h-10 rounded-full" />
        {!collapsed && (
          <p className="text-lg font-bold tracking-wide text-orange-500">NoCodeNexus</p>
        )}
      </div>

      {/* Sidebar Menu */}
      <div className="flex flex-col gap-y-2 overflow-y-auto px-2 pb-6 [scrollbar-width:_thin]">
        {navbarLinks.map((link) => {
          const linkPath = link.requiresFileId && fileId 
            ? `${link.path}/${fileId}` 
            : link.path;
          
          const isDisabled = link.requiresFileId && !fileId;

          return (
            <NavLink
              key={link.label}
              to={linkPath}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-x-2 px-3 py-2 rounded-md transition-colors",
                  collapsed ? "justify-center" : "",
                  isDisabled 
                    ? "opacity-50 cursor-not-allowed pointer-events-none" 
                    : "hover:bg-orange-50 hover:text-orange-600",
                  isActive
                    ? "bg-orange-100 text-orange-600 font-medium"
                    : "text-gray-700"
                )
              }
            >
              <link.icon size={22} className="flex-shrink-0 text-orange-500" />
              {!collapsed && <p>{link.label}</p>}
            </NavLink>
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
