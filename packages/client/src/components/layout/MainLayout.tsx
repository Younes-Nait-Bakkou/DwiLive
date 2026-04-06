import React from "react";
import { Outlet } from "react-router-dom";

export const MainLayout: React.FC = () => {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background font-sans antialiased">
      {/* Sidebar will go here */}
      <aside className="w-64 border-r bg-muted/30">
        <div className="flex h-16 items-center px-6 border-b font-display font-semibold text-lg">
          DwiLive
        </div>
        <nav className="p-4 space-y-2">
          {/* Nav links */}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        <header className="h-16 border-b flex items-center px-6 justify-between bg-background/50 backdrop-blur-sm sticky top-0 z-10">
           {/* Top bar content */}
        </header>
        
        <div className="flex-1 overflow-y-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
