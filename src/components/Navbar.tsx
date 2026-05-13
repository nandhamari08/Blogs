import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X, Feather, Bell, Compass, LayoutGrid, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center py-6 px-4 pointer-events-none">
      <motion.div
        initial={false}
        animate={{
          width: isScrolled ? "auto" : "100%",
          maxWidth: isScrolled ? "1100px" : "1280px",
          paddingLeft: isScrolled ? "24px" : "16px",
          paddingRight: isScrolled ? "10px" : "16px",
          backgroundColor: isScrolled ? "rgba(255, 255, 255, 0.85)" : "rgba(255, 255, 255, 0)",
          backdropFilter: isScrolled ? "blur(20px)" : "blur(0px)",
          borderRadius: isScrolled ? "28px" : "0px",
          border: isScrolled ? "1px solid rgba(255, 255, 255, 0.5)" : "1px solid rgba(255, 255, 255, 0)",
          boxShadow: isScrolled ? "0 25px 50px -12px rgba(0, 0, 0, 0.08)" : "0 0px 0px rgba(0, 0, 0, 0)"
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="flex items-center justify-between py-2 transition-all duration-300 pointer-events-auto overflow-hidden"
      >
        {/* Logo Section */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="absolute inset-0 bg-primary-500 blur-xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
            <div className="relative w-11 h-11 bg-gradient-to-br from-primary-600 to-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-primary-500/20 group-hover:scale-105 transition-all duration-500">
              <Feather size={24} />
            </div>
          </div>
          <span className="text-xl font-display font-black tracking-tight text-slate-900 hidden sm:block">
            Dev<span className="text-primary-600">Ink</span>
          </span>
        </Link>

        {/* Center Navigation - Floating Links */}
        <div className="hidden lg:flex items-center bg-slate-50/50 rounded-2xl p-1.5 border border-slate-100/50">
          <NavLink to="/" active={location.pathname === '/'} icon={<Compass size={18} />}>Explore</NavLink>
          <NavLink to="#" icon={<LayoutGrid size={18} />}>Topics</NavLink>
          <NavLink to="#" icon={<Zap size={18} />}>Trending</NavLink>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-2">


          <button className="btn-primary !px-6 !py-2.5 !rounded-[1.25rem] !text-xs whitespace-nowrap">
            Join Now
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center text-slate-600 bg-slate-50 rounded-xl border border-slate-100 ml-2"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.div>

      {/* Mobile Menu - Premium Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute top-28 left-4 right-4 bg-white/95 backdrop-blur-2xl rounded-[2.5rem] border border-white shadow-2xl overflow-hidden z-40 lg:hidden p-8"
          >
            <div className="flex flex-col gap-4">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-2 ml-2">Navigation</h4>
              <MobileNavLink to="/" active={location.pathname === '/'} onClick={() => setIsMobileMenuOpen(false)}>Home</MobileNavLink>
              <MobileNavLink to="#" onClick={() => setIsMobileMenuOpen(false)}>Categories</MobileNavLink>
              <MobileNavLink to="#" onClick={() => setIsMobileMenuOpen(false)}>Trending</MobileNavLink>
              <MobileNavLink to="#" onClick={() => setIsMobileMenuOpen(false)}>About Us</MobileNavLink>
              <hr className="my-4 border-slate-100" />
              <div className="flex gap-4">
                <button className="flex-1 py-4 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-900 font-bold gap-3 border border-slate-100">
                  <Search size={20} className="text-primary-600" /> Search
                </button>
                <button className="flex-1 py-4 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-900 font-bold gap-3 border border-slate-100">
                  <Bell size={20} className="text-primary-600" /> Alerts
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// Helper Components
const NavLink: React.FC<{ to: string, children: React.ReactNode, icon: React.ReactNode, active?: boolean }> = ({ to, children, icon, active }) => (
  <Link
    to={to}
    className={`flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-sm font-black uppercase tracking-widest transition-all duration-300 ${active
      ? 'bg-white text-primary-600 shadow-sm shadow-primary-500/5'
      : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'
      }`}
  >
    {icon}
    <span>{children}</span>
  </Link>
);

const MobileNavLink: React.FC<{ to: string, children: React.ReactNode, active?: boolean, onClick: () => void }> = ({ to, children, active, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className={`p-5 rounded-2xl flex items-center justify-between transition-all ${active ? 'bg-primary-50 text-primary-600' : 'bg-slate-50 text-slate-900'
      }`}
  >
    <span className="text-xl font-bold">{children}</span>
    <Compass size={20} className={active ? 'text-primary-600' : 'text-slate-300'} />
  </Link>
);

export default Navbar;
