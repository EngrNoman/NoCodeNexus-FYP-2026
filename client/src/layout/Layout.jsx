import React, { useRef, useState } from 'react'
import { useMediaQuery } from '@uidotdev/usehooks'
import { SideBar } from '../layout/Sidebar'
import { cn } from "../utils/cn"
import { Header } from "./Header"
import { Outlet, useParams, useLocation } from 'react-router-dom'
import AISuggestion from '../components/AISuggestion'

const Layout = () => {
  const isDesktopDevice = useMediaQuery("(min-width:768px)")
  const [collapsed, setCollapsed] = useState(false)
  const sidebarRef = useRef(null)
  
  const { fileId } = useParams()
  const location = useLocation()
  
  // Debug logs
  console.log("🔍 Current Path:", location.pathname)
  console.log("📁 FileId from useParams:", fileId)
  
  const showAIButton = 
    location.pathname.includes('/cleaning') || 
    location.pathname.includes('/feature-engineering')
  
  console.log("✨ Show AI Button?", showAIButton)

  return (
    <div className="min-h-screen bg-lightBg text-primary transition-colors">
      
      {/* Test div - should always show */}
      {/* <div style={{
        position: 'fixed',
        top: '10px',
        right: '10px',
        backgroundColor: 'green',
        color: 'white',
        padding: '10px',
        zIndex: 9999,
        borderRadius: '5px'
      }}>
        TEST DIV - Path: {location.pathname}
      </div> */}

      {/* Overlay for mobile when sidebar open */}
      <div className={cn(
        "pointer-events-none fixed inset-0 -z-10 bg-black opacity-0 transition-opacity",
        !collapsed && "max-md:pointer-events-auto max-md:opacity-30 max-md:z-50",
      )} />

      {/* Sidebar */}
      <SideBar ref={sidebarRef} collapsed={collapsed} />

      {/* Main content */}
      <div className={cn(
        "transition-[margin] duration-300",
        collapsed ? "md:ml-[70px]" : "md:ml-[200px]"
      )}>
        
        {/* Header */}
        <Header collapsed={collapsed} setCollapsed={setCollapsed} />

        {/* Outlet content */}
        <div className="h-[calc(100vh-60px)] overflow-y-auto overflow-x-hidden p-1 bg-lightBg text-primary">
          <Outlet />
        </div>
      </div>

      {/* AI Suggestion Button */}
      {console.log("🎯 Rendering AI Button:", showAIButton && fileId)}
      {showAIButton && fileId && (
        <AISuggestion fileId={fileId} baseUrl="http://localhost:5000/api" />
      )}
      
      {/* Force render test */}
      {showAIButton && !fileId && (
        <div style={{
          position: 'fixed',
          bottom: '10px',
          left: '10px',
          backgroundColor: 'orange',
          color: 'white',
          padding: '10px',
          zIndex: 9999
        }}>
          NO FILE ID!
        </div>
      )}
    </div>
  )
}

export default Layout