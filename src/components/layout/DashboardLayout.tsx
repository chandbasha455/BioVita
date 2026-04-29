import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, AlertTriangle, Fingerprint, Settings, LogOut, Bell, Search, User } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

export const DashboardLayout = ({ children, isAdmin = false }: { children: React.ReactNode, isAdmin?: boolean }) => {
  const location = useLocation();
  
  const doctorLinks = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Emergency Search', icon: Fingerprint, path: '/dashboard/search' },
    { name: 'Patient Records', icon: Users, path: '/dashboard/records' },
  ];

  const adminLinks = [
    { name: 'Admin Overview', icon: LayoutDashboard, path: '/admin' },
    { name: 'Hospitals', icon: Users, path: '/admin/hospitals' },
    { name: 'System Alerts', icon: AlertTriangle, path: '/admin/alerts' },
  ];

  const links = isAdmin ? adminLinks : doctorLinks;

  return (
    <div className="flex min-h-screen bg-slate-100/50">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 w-64 bg-white border-r border-slate-200 z-30 transition-transform sm:translate-x-0 hidden sm:flex flex-col">
        <div className="flex h-16 items-center px-6 border-b border-slate-100">
          <Link to="/" className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600">
              <Fingerprint className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-display font-bold">BioVita<span className="text-primary-500 font-normal text-sm ml-1">{isAdmin ? 'Admin' : 'Dr'}</span></span>
          </Link>
        </div>
        
        <nav className="flex-1 space-y-1 px-3 py-4">
          {links.map((link) => {
            const isActive = location.pathname === link.path || location.pathname.startsWith(link.path + '/');
            return (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  'flex items-center px-3 py-2.5 text-sm font-medium rounded-xl transition-all',
                  isActive 
                    ? 'bg-primary-50 text-primary-700' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                )}
              >
                <link.icon className={cn("mr-3 h-5 w-5", isActive ? "text-primary-600" : "text-slate-400")} />
                {link.name}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <Link to="/" className="flex items-center px-3 py-2 text-sm font-medium text-red-600 rounded-xl hover:bg-red-50 transition-colors">
            <LogOut className="mr-3 h-5 w-5" />
            Sign Out
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col sm:pl-64">
        {/* Top Header */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between bg-white/70 backdrop-blur-md px-4 sm:px-6 border-b border-slate-200/50">
          <div className="flex flex-1">
            {!isAdmin && (
              <div className="w-full max-w-lg hidden md:flex relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Quick Search via Identity ID..." 
                  className="w-full pl-9 pr-4 py-2 bg-slate-100/50 border-transparent rounded-full text-sm focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                />
              </div>
            )}
          </div>
          <div className="flex items-center space-x-4">
            <button className="relative p-2 text-slate-400 hover:text-slate-500">
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
              <Bell className="h-5 w-5" />
            </button>
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-accent-400 to-primary-500 flex items-center justify-center text-white font-medium shadow-sm">
                {isAdmin ? 'AD' : 'DR'}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mx-auto max-w-6xl"
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
};
