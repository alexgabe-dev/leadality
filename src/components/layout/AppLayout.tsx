import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Activity, LayoutDashboard, Settings, Radar, FolderOpen, LogOut } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAuth } from '../../lib/auth';
import { AnimatePresence, motion } from 'motion/react';

export default function AppLayout() {
  const location = useLocation();
  const { signOut } = useAuth();
  
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Projects', path: '/projects', icon: FolderOpen },
    { name: 'Leads', path: '/leads', icon: Activity },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <div className="h-screen w-full flex flex-col md:flex-row overflow-hidden font-sans text-slate-900 bg-slate-50 md:bg-white text-[15px] sm:text-sm">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 border-r border-slate-200 bg-slate-50 flex-col shrink-0">
        <div className="p-6 flex items-center gap-3 shrink-0">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-8 h-8 bg-black rounded-xl flex items-center justify-center shadow-md">
              <div className="w-4 h-4 bg-white rounded-sm rotate-45"></div>
            </div>
            <span className="font-bold tracking-tight text-xl italic">SignalScout</span>
          </Link>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center px-3 py-2.5 text-[15px] sm:text-sm font-medium transition-all duration-200 relative",
                location.pathname.startsWith(item.path) 
                  ? "bg-white border border-slate-200/60 rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.02)] text-indigo-600" 
                  : "text-slate-600 hover:bg-slate-200/50 hover:text-slate-900 rounded-xl"
              )}
            >
              <item.icon className="w-[18px] h-[18px] mr-3" />
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="p-4 mt-auto border-t border-slate-200/60 shrink-0">
           <button 
             onClick={() => signOut()}
             className="flex items-center w-full px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-200/50 hover:text-rose-600 rounded-xl transition-all duration-200"
           >
             <LogOut className="w-[18px] h-[18px] mr-3" />
             Sign out
           </button>
           <div className="mt-4 bg-slate-900 text-white p-4 rounded-2xl shadow-xl border border-slate-800 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10 blur-xl">
               <div className="w-16 h-16 bg-indigo-500 rounded-full" />
             </div>
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Starter Plan</p>
             <p className="text-sm font-medium mb-3">64 / 100 Leads used</p>
             <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
               <div className="bg-indigo-500 w-[64%] h-full rounded-full"></div>
             </div>
           </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col bg-white overflow-hidden md:rounded-l-3xl md:shadow-[-5px_0_30px_rgba(0,0,0,0.05)] border-l-0 md:border-l border-slate-200 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname.split('/')[1] || '/'} // animate based on root path
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="flex-1 flex flex-col overflow-hidden w-full h-full"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden flex items-center justify-around border-t border-slate-200 bg-white/80 backdrop-blur-xl pb-safe pt-2 px-2 shrink-0 z-50">
        {navItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-col items-center justify-center w-full py-2 px-1 relative transition-colors",
                isActive ? "text-indigo-600" : "text-slate-500"
              )}
            >
              <div className={cn(
                "p-1.5 rounded-full transition-all duration-300", 
                isActive ? "bg-indigo-50 text-indigo-600" : ""
              )}>
                <item.icon className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-medium mt-1">{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
