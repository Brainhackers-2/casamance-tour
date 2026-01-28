import React, { useState, useEffect } from 'react';
import { MemoryRouter, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { 
  Menu, X, Home, Compass, MapPin, Activity as ActivityIcon, 
  Calendar, MessageSquare, Star, Image as ImageIcon, Phone,
  Facebook, Instagram, Twitter, Users, Bed, ChevronDown, Camera, Mail, Utensils, Check, LogOut, LogIn, LayoutDashboard, ArrowUp, Globe, Share2, QrCode, Download, Copy, AlertCircle, RefreshCw, Link as LinkIcon, Edit3, Inbox, User as UserIcon
} from 'lucide-react';

// Supabase
import { supabase, mapSupabaseUser } from './supabase';

// Context
import { LanguageProvider, useTranslation } from './LanguageContext';
import { Language, User } from './types';

// Pages
import HomePage from './pages/HomePage';
import DiscoveryPage from './pages/DiscoveryPage';
import VisitPage from './pages/VisitPage';
import LocationDetailPage from './pages/LocationDetailPage';
import ActivitiesPage from './pages/ActivitiesPage';
import BookingPage from './pages/BookingPage';
import MyBookingsPage from './pages/MyBookingsPage';
import TestimonialsPage from './pages/TestimonialsPage';
import ReviewsPage from './pages/ReviewsPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import GuidesPage from './pages/GuidesPage';
import AccommodationsPage from './pages/AccommodationsPage';
import GastronomyPage from './pages/GastronomyPage';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';

// Components
import Chatbot from './components/Chatbot';

const LanguageSelector = () => {
  const { language, setLanguage, t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const langs: { id: Language; label: string }[] = [
    { id: 'fr', label: 'FR' },
    { id: 'en', label: 'EN' },
    { id: 'wo', label: 'WO' },
    { id: 'dyo', label: 'DY' },
    { id: 'man', label: 'MA' },
    { id: 'ff', label: 'FF' },
  ];

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 bg-white/80 hover:bg-white rounded-full text-[10px] font-black border border-slate-200 transition-all shadow-sm"
      >
        <Globe size={12} className="text-emerald-600" />
        {language.toUpperCase()}
      </button>
      
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-32 bg-white rounded-2xl shadow-2xl border border-slate-100 p-2 z-[70] animate-in fade-in slide-in-from-top-2 duration-200">
          {langs.map((l) => (
            <button
              key={l.id}
              onClick={() => { setLanguage(l.id); setIsOpen(false); }}
              className={`w-full text-left px-3 py-2 rounded-xl text-[10px] font-bold transition-colors flex justify-between items-center ${
                language === l.id ? 'bg-emerald-50 text-emerald-600' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span>{t(`lang.${l.id}`)}</span>
              <span className="opacity-40">{l.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-24 right-6 z-[60] p-4 bg-emerald-600 text-white rounded-full shadow-2xl transition-all duration-300 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0 pointer-events-none'
      } hover:bg-emerald-500 hover:scale-110 active:scale-95`}
    >
      <ArrowUp size={24} />
    </button>
  );
};

const ProtectedRoute: React.FC<{ 
  children: React.ReactNode; 
  isAuthenticated: boolean; 
  adminOnly?: boolean; 
  user: User | null; 
}> = ({ children, isAuthenticated, adminOnly = false, user }) => {
  const location = useLocation();
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  if (adminOnly && user?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
};

const Navbar: React.FC<{ user: User | null, onLogout: () => void }> = ({ user, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showExplorer, setShowExplorer] = useState(false);
  const { t } = useTranslation();
  const location = useLocation();

  const isAuthenticated = !!user;
  const isAdmin = user?.role === 'admin';

  const baseLinks = isAuthenticated ? [
    { name: t('nav.home'), path: '/', icon: <Home size={18} /> },
    { name: t('nav.discovery'), path: '/discovery', icon: <Compass size={18} /> },
    { name: t('nav.activities'), path: '/activities', icon: <ActivityIcon size={18} /> },
  ] : [
    { name: t('nav.home'), path: '/', icon: <Home size={18} /> }
  ];

  const explorerLinks = [
    { name: t('nav.gastronomy'), path: '/gastronomy', icon: <Utensils size={16} /> },
    { name: t('nav.guides'), path: '/guides', icon: <Users size={16} /> },
    { name: t('nav.accommodations'), path: '/accommodations', icon: <Bed size={16} /> },
    { name: t('nav.gallery'), path: '/gallery', icon: <ImageIcon size={16} /> },
    { name: t('nav.testimonials'), path: '/testimonials', icon: <MessageSquare size={16} /> },
    { name: t('nav.reviews'), path: '/reviews', icon: <Star size={16} /> },
  ];

  if (isAuthenticated && location.pathname !== '/admin') {
    explorerLinks.push({ name: 'Mes Réservations', path: '/my-bookings', icon: <Inbox size={16} /> });
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] bg-white/95 glass border-b border-emerald-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold flex items-center gap-2">
              <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center text-white shadow-lg">
                <Compass size={24} />
              </div>
              <span className="text-emerald-900 hidden sm:block italic">Casamance<span className="text-emerald-500 font-black">Tour</span></span>
            </Link>
          </div>
          
          <div className="hidden lg:flex items-center space-x-1">
            {baseLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${
                  location.pathname === link.path 
                  ? 'text-emerald-600 bg-emerald-50 shadow-sm' 
                  : 'text-slate-600 hover:text-emerald-600 hover:bg-emerald-50/50'
                }`}
              >
                {link.icon}
                {link.name}
              </Link>
            ))}

            {isAuthenticated && (
              <>
                <div className="relative">
                  <button 
                    onMouseEnter={() => setShowExplorer(true)}
                    onClick={() => setShowExplorer(!showExplorer)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${
                      explorerLinks.some(l => l.path === location.pathname)
                      ? 'text-emerald-600 bg-emerald-50'
                      : 'text-slate-600 hover:text-emerald-600 hover:bg-emerald-50/50'
                    }`}
                  >
                    {t('nav.explorer')} <ChevronDown size={14} className={`transition-transform ${showExplorer ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {showExplorer && (
                    <div 
                      onMouseLeave={() => setShowExplorer(false)}
                      className="absolute top-full left-0 w-60 mt-2 bg-white rounded-2xl shadow-2xl border border-slate-100 p-2 animate-in fade-in slide-in-from-top-2 duration-200"
                    >
                      {explorerLinks.map((link) => (
                        <Link
                          key={link.path}
                          to={link.path}
                          onClick={() => setShowExplorer(false)}
                          className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                            location.pathname === link.path 
                            ? 'text-emerald-600 bg-emerald-50'
                            : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-600'
                          }`}
                        >
                          {link.icon}
                          {link.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  to="/contact"
                  className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold transition-all ${
                    location.pathname === '/contact'
                    ? 'bg-emerald-600 text-white shadow-lg'
                    : 'bg-slate-900 text-white hover:bg-emerald-600'
                  }`}
                >
                  <Mail size={16} />
                  {t('nav.contact')}
                </Link>

                {isAdmin && (
                  <Link
                    to="/admin"
                    className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-black transition-all ${
                      location.pathname === '/admin'
                      ? 'bg-indigo-600 text-white shadow-lg'
                      : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'
                    }`}
                  >
                    <LayoutDashboard size={16} />
                    Panel Admin
                  </Link>
                )}
              </>
            )}

            <div className="flex items-center gap-4 ml-4">
              <LanguageSelector />
              {isAuthenticated ? (
                <>
                  <div className="h-8 w-[1px] bg-slate-200 mx-1"></div>
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-full border border-slate-200">
                    <UserIcon size={14} className="text-slate-500" />
                    <span className="text-[10px] font-black text-slate-700">{user.name}</span>
                  </div>
                  <button 
                    onClick={onLogout}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                    title={t('nav.logout')}
                  >
                    <LogOut size={20} />
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="flex items-center gap-2 px-6 py-2 bg-emerald-600 text-white rounded-full text-sm font-black shadow-lg shadow-emerald-200 hover:bg-emerald-500 transition-all hover:-translate-y-0.5"
                >
                  <LogIn size={18} />
                  {t('nav.login')}
                </Link>
              )}
            </div>
          </div>

          <div className="lg:hidden flex items-center gap-4">
            <LanguageSelector />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-emerald-900 hover:bg-emerald-50 transition-colors"
              aria-label="Menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-white/98 border-t border-emerald-100 animate-in slide-in-from-top duration-300 overflow-y-auto max-h-[90vh] shadow-2xl">
          <div className="px-4 pt-4 pb-8 space-y-6">
            {isAuthenticated && (
              <div className="p-4 bg-emerald-50 rounded-2xl mb-4 border border-emerald-100">
                <p className="text-xs font-bold text-slate-500">{isAdmin ? 'Mode Admin,' : 'Bienvenue,'}</p>
                <p className="font-black text-emerald-900 flex items-center gap-2 uppercase tracking-wide">
                   <UserIcon size={16} /> {user.name}
                </p>
              </div>
            )}

            <div className="space-y-1">
              {baseLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-4 px-4 py-3 rounded-xl text-base font-bold ${
                    location.pathname === link.path ? 'text-emerald-600 bg-emerald-50' : 'text-slate-600'
                  }`}
                >
                  {link.icon}
                  {link.name}
                </Link>
              ))}
            </div>

            {isAuthenticated && (
              <>
                <div className="space-y-1">
                  <p className="px-3 text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{t('nav.explorer')}</p>
                  {explorerLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center gap-4 px-4 py-3 rounded-xl text-base font-bold ${
                        location.pathname === link.path ? 'text-emerald-600 bg-emerald-50' : 'text-slate-600'
                  }`}
                    >
                      {link.icon}
                      {link.name}
                    </Link>
                  ))}
                </div>
                
                <div className="space-y-1">
                  <Link
                    to="/contact"
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-4 px-4 py-3 rounded-xl text-base font-bold ${
                      location.pathname === '/contact' ? 'text-emerald-600 bg-emerald-50' : 'text-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-center w-6 h-6"><Mail size={18} /></div>
                    {t('nav.contact')}
                  </Link>

                  {isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center gap-4 px-4 py-3 rounded-xl text-base font-black ${
                        location.pathname === '/admin' ? 'bg-indigo-600 text-white shadow-lg' : 'text-indigo-600 bg-indigo-50'
                      }`}
                    >
                      <div className="flex items-center justify-center w-6 h-6"><LayoutDashboard size={18} /></div>
                      Panel Admin
                    </Link>
                  )}
                </div>
              </>
            )}

            {!isAuthenticated ? (
              <Link 
                to="/login" 
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-3 w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-xl"
              >
                <LogIn size={18} /> {t('nav.login')}
              </Link>
            ) : (
              <button 
                onClick={() => { onLogout(); setIsOpen(false); }}
                className="flex items-center justify-center gap-3 w-full py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-xl"
              >
                <LogOut size={18} /> {t('nav.logout')}
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer: React.FC = () => {
  const { t } = useTranslation();
  const [showQR, setShowQR] = useState(false);
  const [customUrl, setCustomUrl] = useState(window.location.href);
  
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${encodeURIComponent(customUrl)}&bgcolor=ffffff&color=000000&margin=4&ecc=M`;

  const copyUrl = () => {
    navigator.clipboard.writeText(customUrl);
    alert('Lien copié dans le presse-papier !');
  };

  const resetToCurrent = () => {
    setCustomUrl(window.location.href);
  };

  return (
    <footer className="bg-slate-900 text-slate-300 py-24 px-4 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="space-y-8">
          <h3 className="text-white text-3xl font-black flex items-center gap-3">
            <Compass className="text-emerald-500" size={32} />
            CasamanceTour
          </h3>
          <p className="text-lg leading-relaxed opacity-70">
            Le portail de référence pour un tourisme durable et authentique en Casamance.
          </p>
          <div className="flex space-x-5">
            <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-emerald-600 transition-all hover:-translate-y-1 text-white shadow-lg"><Facebook size={24} /></a>
            <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-emerald-600 transition-all hover:-translate-y-1 text-white shadow-lg"><Instagram size={24} /></a>
            <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-emerald-600 transition-all hover:-translate-y-1 text-white shadow-lg"><Twitter size={24} /></a>
            <button 
              onClick={() => {
                setCustomUrl(window.location.href);
                setShowQR(true);
              }}
              className="w-12 h-12 rounded-2xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all hover:-translate-y-1 shadow-lg border border-emerald-500/30"
              title="Afficher le QR Code"
            >
              <QrCode size={24} />
            </button>
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-8 text-xl">Services</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/gastronomy" className="hover:text-emerald-500 transition-colors">{t('nav.gastronomy')}</Link></li>
            <li><Link to="/guides" className="hover:text-emerald-500 transition-colors">{t('nav.guides')}</Link></li>
            <li><Link to="/accommodations" className="hover:text-emerald-500 transition-colors">{t('nav.accommodations')}</Link></li>
            <li><Link to="/activities" className="hover:text-emerald-500 transition-colors">{t('nav.activities')}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-8 text-xl">Communauté</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/gallery" className="hover:text-emerald-500 transition-colors">{t('nav.gallery')}</Link></li>
            <li><Link to="/testimonials" className="hover:text-emerald-500 transition-colors">{t('nav.testimonials')}</Link></li>
            <li><Link to="/reviews" className="hover:text-emerald-500 transition-colors">{t('nav.reviews')}</Link></li>
            <li><Link to="/contact" className="hover:text-emerald-500 transition-colors">{t('nav.contact')}</Link></li>
          </ul>
        </div>

        <div className="space-y-8">
          <h4 className="text-white font-bold mb-8 text-xl">Newsletter</h4>
          <p className="text-sm opacity-70">Recevez nos conseils de voyage.</p>
          <div className="flex bg-white/5 p-2 rounded-2xl border border-white/10">
            <input 
              name="email"
              autoComplete="email"
              type="email" 
              placeholder="Votre email" 
              className="bg-transparent border-none px-4 py-3 w-full focus:ring-0 text-sm text-white"
            />
            <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 rounded-xl transition-all font-bold text-sm shadow-lg">
              OK
            </button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto border-t border-white/10 mt-20 pt-12 flex justify-center items-center">
        <p className="text-center text-lg md:text-xl font-black text-white tracking-wide drop-shadow-sm">
          &copy; 2026 Casamance Tour - Système Multilingue Intégré.
        </p>
      </div>

      {showQR && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/95 backdrop-blur-xl animate-in fade-in duration-300"
          onClick={() => setShowQR(false)}
        >
          <div 
            className="bg-white rounded-[3.5rem] p-8 md:p-12 max-w-xl w-full text-center space-y-8 animate-in zoom-in duration-300 shadow-[0_35px_60px_-15px_rgba(0,0,0,0.5)] relative border border-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setShowQR(false)}
              className="absolute top-8 right-8 text-slate-400 hover:text-slate-900 p-2 bg-slate-100 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
            
            <div className="space-y-4">
              <div className="w-16 h-16 bg-emerald-600 text-white rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-200">
                <QrCode size={32} />
              </div>
              <h3 className="text-3xl font-black text-slate-900">Générer un QR Code</h3>
              <p className="text-sm text-slate-500 font-medium px-4">
                Collez l'adresse que vous souhaitez partager. Le QR code s'adapte à votre saisie.
              </p>
            </div>

            <div className="space-y-3">
              <div className="relative group">
                <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" size={18} />
                <input 
                  type="text" 
                  value={customUrl}
                  onChange={(e) => setCustomUrl(e.target.value)}
                  placeholder="Collez votre lien ici..."
                  className="w-full pl-12 pr-12 py-5 bg-slate-50 border-2 border-slate-100 rounded-[2rem] focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 focus:outline-none font-medium text-sm transition-all"
                />
                <button 
                  onClick={resetToCurrent}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-indigo-600 bg-white rounded-xl shadow-sm border border-slate-100 transition-all"
                  title="Utiliser l'adresse actuelle"
                >
                  <RefreshCw size={16} />
                </button>
              </div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest text-left pl-2">Conseil : Utilisez le lien "Preview" ou "Published" pour éviter l'éditeur.</p>
            </div>

            <div className="bg-white p-2 rounded-[2.5rem] border-4 border-slate-50 shadow-inner flex flex-col items-center justify-center">
              <div className="bg-white p-6 rounded-[2rem] border-2 border-dashed border-slate-100">
                <img 
                  src={qrUrl} 
                  alt="QR Code Interactif" 
                  className="w-full max-w-[240px] h-auto aspect-square rounded-xl transition-all"
                  style={{ imageRendering: 'pixelated' }}
                />
              </div>
            </div>

            <div className="space-y-4">
              {customUrl.includes('aistudio.google.com') && !customUrl.includes('showPreview') && (
                <div className="bg-amber-50 rounded-2xl p-4 border border-amber-100 flex items-start gap-3 text-left">
                  <AlertCircle className="text-amber-500 shrink-0 mt-0.5" size={18} />
                  <p className="text-[11px] text-amber-800 font-medium leading-relaxed">
                    <strong>Attention :</strong> Ce lien pointe vers l'<strong>éditeur</strong>. Vos visiteurs auront besoin de permissions pour voir le site. Préférez le lien de prévisualisation !
                  </p>
                </div>
              )}
            </div>

            <div className="flex gap-4">
              <button 
                onClick={copyUrl}
                className="flex-1 py-5 bg-slate-900 text-white rounded-2xl font-black text-xs flex items-center justify-center gap-3 hover:bg-slate-800 transition-all shadow-xl"
              >
                <Copy size={18} /> Copier le lien
              </button>
              <a 
                href={qrUrl} 
                target="_blank"
                download="qr-casamance.png"
                className="flex-1 py-5 bg-emerald-600 text-white rounded-2xl font-black text-xs flex items-center justify-center gap-3 hover:bg-emerald-500 transition-all shadow-xl shadow-emerald-200"
              >
                <Download size={18} /> Télécharger
              </a>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(mapSupabaseUser(session.user));
      }
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser(mapSupabaseUser(session.user));
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-emerald-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  const isAuthenticated = !!user;

  return (
    <LanguageProvider>
      <MemoryRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col selection:bg-emerald-200 selection:text-emerald-900 bg-slate-50">
          <Navbar user={user} onLogout={handleLogout} />
          <main className="flex-grow pt-20">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={isAuthenticated ? <Navigate to="/" replace /> : <LoginPage onLogin={handleLogin} />} />
              
              <Route path="/discovery" element={<ProtectedRoute isAuthenticated={isAuthenticated} user={user}><DiscoveryPage /></ProtectedRoute>} />
              <Route path="/visit" element={<ProtectedRoute isAuthenticated={isAuthenticated} user={user}><VisitPage /></ProtectedRoute>} />
              <Route path="/visit/:id" element={<ProtectedRoute isAuthenticated={isAuthenticated} user={user}><LocationDetailPage /></ProtectedRoute>} />
              <Route path="/guides" element={<ProtectedRoute isAuthenticated={isAuthenticated} user={user}><GuidesPage /></ProtectedRoute>} />
              <Route path="/accommodations" element={<ProtectedRoute isAuthenticated={isAuthenticated} user={user}><AccommodationsPage /></ProtectedRoute>} />
              <Route path="/activities" element={<ProtectedRoute isAuthenticated={isAuthenticated} user={user}><ActivitiesPage /></ProtectedRoute>} />
              <Route path="/booking" element={<ProtectedRoute isAuthenticated={isAuthenticated} user={user}><BookingPage /></ProtectedRoute>} />
              <Route path="/my-bookings" element={<ProtectedRoute isAuthenticated={isAuthenticated} user={user}><MyBookingsPage /></ProtectedRoute>} />
              <Route path="/testimonials" element={<ProtectedRoute isAuthenticated={isAuthenticated} user={user}><TestimonialsPage /></ProtectedRoute>} />
              <Route path="/reviews" element={<ProtectedRoute isAuthenticated={isAuthenticated} user={user}><ReviewsPage /></ProtectedRoute>} />
              <Route path="/gallery" element={<ProtectedRoute isAuthenticated={isAuthenticated} user={user}><GalleryPage /></ProtectedRoute>} />
              <Route path="/contact" element={<ProtectedRoute isAuthenticated={isAuthenticated} user={user}><ContactPage /></ProtectedRoute>} />
              <Route path="/gastronomy" element={<ProtectedRoute isAuthenticated={isAuthenticated} user={user}><GastronomyPage /></ProtectedRoute>} />
              
              <Route path="/admin" element={<ProtectedRoute isAuthenticated={isAuthenticated} adminOnly={true} user={user}><AdminDashboard /></ProtectedRoute>} />
            </Routes>
          </main>
          <Footer />
          <Chatbot />
          <ScrollToTopButton />
        </div>
      </MemoryRouter>
    </LanguageProvider>
  );
};

export default App;