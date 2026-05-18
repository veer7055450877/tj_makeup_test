import React, { useState, useEffect, useRef } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Calendar, 
  Image as ImageIcon, 
  Settings, 
  LogOut, 
  Users, 
  Menu, 
  X,
  Sparkles,
  BookOpen,
  Bell,
  Search,
  CheckCircle2,
  Clock,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { dataService } from '../../lib/dataService';

export const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any>(null);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();
  const searchRef = useRef<HTMLDivElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isAuth = localStorage.getItem('tj_admin_auth');
    if (!isAuth) navigate('/admin/login');
    
    dataService.getNotifications().then(setNotifications);
  }, [navigate]);

  // Handle Search
  useEffect(() => {
    if (searchQuery.length > 1) {
      setIsSearching(true);
      dataService.searchGlobal(searchQuery).then(results => {
        setSearchResults(results);
      });
    } else {
      setSearchResults(null);
      setIsSearching(false);
    }
  }, [searchQuery]);

  // Close overlays on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchQuery('');
      }
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const menuItems = [
    { icon: LayoutDashboard, label: 'Overview', path: '/admin' },
    { icon: Calendar, label: 'Bookings', path: '/admin/bookings' },
    { icon: ImageIcon, label: 'Portfolio', path: '/admin/portfolio' },
    { icon: Sparkles, label: 'Services', path: '/admin/services' },
    { icon: Users, label: 'Team', path: '/admin/team' },
    { icon: BookOpen, label: 'Blog CMS', path: '/admin/blog' },
    { icon: Settings, label: 'Settings', path: '/admin/settings' },
  ];

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markAsRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const handleLogout = () => {
    localStorage.removeItem('tj_admin_auth');
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] flex flex-col lg:flex-row font-sans selection:bg-luxury-gold selection:text-white">
      {/* Mobile Header */}
      <header className="lg:hidden bg-luxury-charcoal text-luxury-nude p-4 flex justify-between items-center sticky top-0 z-[1100] shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-luxury-gold rounded-full flex items-center justify-center">
            <Sparkles size={16} className="text-white" />
          </div>
          <span className="font-serif text-lg uppercase tracking-widest">TJ Admin</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2">
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Sidebar */}
      <AnimatePresence>
        {(isSidebarOpen || window.innerWidth >= 1024) && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            className={`fixed inset-y-0 left-0 w-72 bg-luxury-charcoal text-luxury-nude p-8 z-[1050] lg:relative lg:flex flex-col shadow-2xl ${
              isSidebarOpen ? 'block' : 'hidden lg:flex'
            }`}
          >
            <div className="mb-12 flex items-center space-x-4">
              <div className="w-10 h-10 bg-luxury-gold rounded-full flex items-center justify-center shadow-lg shadow-luxury-gold/20">
                <Sparkles size={20} className="text-white" />
              </div>
              <div>
                <h2 className="font-serif text-xl uppercase tracking-tighter leading-none">Artistry</h2>
                <span className="text-[8px] uppercase tracking-[0.4em] opacity-40">Management Suite</span>
              </div>
            </div>

            <nav className="space-y-1 flex-1">
              {menuItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.label}
                    to={item.path}
                    onClick={() => setIsSidebarOpen(false)}
                    className={`flex items-center space-x-4 p-4 rounded-sm transition-all group relative ${
                      isActive ? 'text-white' : 'text-luxury-nude/40 hover:text-luxury-nude'
                    }`}
                  >
                    {isActive && (
                      <motion.div 
                        layoutId="active-nav"
                        className="absolute inset-0 bg-white/5 border-r-2 border-luxury-gold pointer-events-none"
                      />
                    )}
                    <item.icon size={18} className={isActive ? 'text-luxury-gold' : 'group-hover:text-luxury-gold transition-colors'} />
                    <span className="text-[10px] uppercase tracking-[0.2em] font-medium relative z-10">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto pt-8 border-t border-white/5">
              <button 
                onClick={handleLogout}
                className="flex items-center space-x-4 p-4 text-[10px] uppercase tracking-widest opacity-40 hover:opacity-100 hover:text-red-400 transition-all w-full"
              >
                <LogOut size={18} />
                <span>Sign Out</span>
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Top Header Bar */}
        <header className="h-20 bg-white border-b border-luxury-bronze/5 flex items-center justify-between px-6 lg:px-12 sticky top-0 z-[1000]">
          {/* Global Search */}
          <div className="relative w-full max-w-md" ref={searchRef}>
            <Search className="absolute left-0 top-1/2 -translate-y-1/2 text-luxury-bronze/20" size={16} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search bookings, portfolio, services..." 
              className="w-full bg-transparent pl-8 pr-4 py-2 text-xs outline-none focus:border-b border-luxury-gold/30 transition-all"
            />
            
            <AnimatePresence>
              {searchResults && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full left-0 w-full bg-white shadow-2xl border border-luxury-bronze/5 mt-2 rounded-sm max-h-[70vh] overflow-y-auto z-[1100] backdrop-blur-xl bg-white/95"
                >
                  <div className="p-4 space-y-6">
                    {/* Bookings Results */}
                    {searchResults.bookings.length > 0 && (
                      <div>
                        <span className="text-[8px] uppercase tracking-widest text-luxury-bronze/40 mb-3 block">Bookings</span>
                        <div className="space-y-2">
                          {searchResults.bookings.map((b: any) => (
                            <Link key={b.id} to="/admin/bookings" onClick={() => setSearchQuery('')} className="flex items-center justify-between p-3 hover:bg-luxury-nude/30 transition-colors group">
                              <div>
                                <p className="text-[10px] font-bold text-luxury-bronze">{b.client}</p>
                                <p className="text-[8px] opacity-40">{b.service}</p>
                              </div>
                              <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-all text-luxury-gold" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* Portfolio Results */}
                    {searchResults.portfolio.length > 0 && (
                      <div>
                        <span className="text-[8px] uppercase tracking-widest text-luxury-bronze/40 mb-3 block">Portfolio</span>
                        <div className="space-y-2">
                          {searchResults.portfolio.map((p: any) => (
                            <Link key={p.id} to="/admin/portfolio" onClick={() => setSearchQuery('')} className="flex items-center space-x-3 p-3 hover:bg-luxury-nude/30 transition-colors group">
                              <img src={p.image} className="w-8 h-8 object-cover rounded-sm grayscale group-hover:grayscale-0 transition-all" alt="" />
                              <div className="flex-1">
                                <p className="text-[10px] font-bold text-luxury-bronze">{p.title}</p>
                                <p className="text-[8px] opacity-40">{p.category}</p>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    {searchResults.bookings.length === 0 && searchResults.portfolio.length === 0 && (
                      <div className="py-8 text-center">
                        <p className="text-[10px] text-luxury-bronze/40 uppercase tracking-widest">No results found for "{searchQuery}"</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex items-center space-x-4 lg:space-x-8">
            {/* Notifications */}
            <div className="relative" ref={notificationRef}>
              <button 
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className="relative text-luxury-bronze/40 hover:text-luxury-bronze transition-colors p-2"
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-luxury-gold rounded-full border-2 border-white animate-pulse" />
                )}
              </button>

              <AnimatePresence>
                {isNotificationsOpen && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 10 }}
                    className="absolute top-full right-0 w-80 bg-white shadow-2xl border border-luxury-bronze/5 mt-2 rounded-sm z-[1100] overflow-hidden"
                  >
                    <div className="p-4 border-b border-luxury-bronze/5 flex justify-between items-center bg-luxury-cream/10">
                      <span className="text-[10px] uppercase tracking-widest font-bold text-luxury-bronze">Notifications</span>
                      <span className="text-[8px] uppercase tracking-widest text-luxury-gold">{unreadCount} Unread</span>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.length > 0 ? (
                        notifications.map((n) => (
                          <div 
                            key={n.id} 
                            onClick={() => markAsRead(n.id)}
                            className={`p-4 border-b border-luxury-bronze/5 hover:bg-luxury-nude/20 transition-all cursor-pointer group relative ${!n.isRead ? 'bg-luxury-gold/5' : ''}`}
                          >
                            {!n.isRead && <div className="absolute left-0 top-0 bottom-0 w-1 bg-luxury-gold" />}
                            <div className="flex justify-between items-start mb-1">
                              <h4 className={`text-[10px] uppercase tracking-widest ${!n.isRead ? 'font-bold text-luxury-bronze' : 'text-luxury-bronze/60'}`}>
                                {n.title}
                              </h4>
                              <span className="text-[8px] opacity-30 flex items-center">
                                <Clock size={8} className="mr-1" /> {n.time}
                              </span>
                            </div>
                            <p className={`text-[10px] leading-relaxed ${!n.isRead ? 'text-luxury-bronze' : 'text-luxury-bronze/40'}`}>
                              {n.message}
                            </p>
                            {!n.isRead && (
                              <button className="mt-2 text-[8px] uppercase tracking-widest text-luxury-gold opacity-0 group-hover:opacity-100 transition-opacity flex items-center">
                                <CheckCircle2 size={10} className="mr-1" /> Mark as read
                              </button>
                            )}
                          </div>
                        ))
                      ) : (
                        <div className="p-8 text-center">
                          <p className="text-[10px] text-luxury-bronze/40 uppercase tracking-widest">All caught up</p>
                        </div>
                      )}
                    </div>
                    <Link to="/admin/bookings" className="block p-4 text-center text-[8px] uppercase tracking-widest text-luxury-bronze/40 hover:text-luxury-gold transition-colors border-t border-luxury-bronze/5">
                      View All Activity
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="hidden lg:block h-8 w-[1px] bg-luxury-bronze/10" />
            
            <div className="flex items-center space-x-4">
              <div className="text-right hidden sm:block">
                <p className="text-[10px] uppercase tracking-widest font-bold text-luxury-bronze">TJ Artist</p>
                <span className="flex items-center text-[8px] uppercase tracking-widest text-green-600 font-bold">
                  <span className="w-1.5 h-1.5 bg-green-600 rounded-full mr-2 animate-pulse" />
                  Live
                </span>
              </div>
              <div className="w-10 h-10 rounded-full bg-luxury-gold/10 border border-luxury-gold/20 flex items-center justify-center text-luxury-gold font-serif">TJ</div>
            </div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <div className="flex-1 p-6 lg:p-12 overflow-y-auto bg-luxury-cream/10">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </div>
      </main>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-luxury-charcoal/80 backdrop-blur-md z-[1040] lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};
