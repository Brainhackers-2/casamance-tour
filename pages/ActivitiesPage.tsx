
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ACTIVITIES, GUIDES } from '../data';
import { Activity as ActivityIcon, Calendar, Waves, TreePine, MapPin, Utensils, Sparkles, Share2, Award, ChevronRight, Languages, X, UserCheck, ArrowRight } from 'lucide-react';
import { useTranslation } from '../LanguageContext';
import { Activity } from '../types';

const ActivitiesPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'All' | 'Sport' | 'Culture' | 'Nature'>('All');
  const [selectedActivityForGuide, setSelectedActivityForGuide] = useState<Activity | null>(null);

  // Filter out Gastronomy from the base list as it has its own dedicated page
  const baseActivities = ACTIVITIES.filter(a => a.type !== 'Gastronomie');
  
  const filteredActivities = filter === 'All' 
    ? baseActivities 
    : baseActivities.filter(a => a.type === filter);
  
  // Find guides matching the activity type for the selection overlay
  const matchingGuidesForActivity = selectedActivityForGuide 
    ? GUIDES.filter(g => g.specialty.includes(selectedActivityForGuide.type as any))
    : [];

  const formatPrice = (price: number) => {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  };

  const handleBookingStart = (act: Activity) => {
    setSelectedActivityForGuide(act);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectGuide = (guide: any) => {
    if (!selectedActivityForGuide) return;
    
    const params = new URLSearchParams();
    params.set('type', selectedActivityForGuide.type);
    params.set('item', selectedActivityForGuide.name);
    params.set('region', selectedActivityForGuide.region);
    params.set('guideName', guide.name);
    params.set('guideImage', guide.image);
    
    navigate(`/booking?${params.toString()}`);
  };

  const handleShare = async (act: any) => {
    const shareData = {
      title: `Activité Casamance : ${act.name}`,
      text: `Regarde cette activité géniale en Casamance : ${act.name} (${act.type})`,
      url: window.location.origin + `/activities`, 
    };

    if (navigator.share) {
      try { await navigator.share(shareData); } catch (err) { console.log('Share error:', err); }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Lien de la page copié !');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-16 relative">
      {/* Guide Selection Overlay (Active when an activity is clicked) */}
      {selectedActivityForGuide && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-4xl rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row animate-in zoom-in duration-300 max-h-[90vh]">
            <div className="md:w-1/3 bg-emerald-900 p-8 text-white space-y-6">
              <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-lg mb-4">
                <UserCheck size={32} />
              </div>
              <h3 className="text-2xl font-black leading-tight">Choisissez votre expert</h3>
              <p className="text-emerald-100/80 text-sm leading-relaxed">
                Pour vivre pleinement cette expérience de <strong>{selectedActivityForGuide.name}</strong>, sélectionnez l'un de nos guides spécialisés en <strong>{selectedActivityForGuide.type}</strong>.
              </p>
              <div className="pt-4 border-t border-emerald-800">
                <p className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Région</p>
                <p className="text-sm font-bold">{selectedActivityForGuide.region}</p>
              </div>
              <button 
                onClick={() => setSelectedActivityForGuide(null)}
                className="w-full py-4 border-2 border-emerald-700 text-emerald-100 rounded-2xl font-bold hover:bg-emerald-800 transition-all text-sm"
              >
                Annuler
              </button>
            </div>
            <div className="md:w-2/3 p-8 md:p-12 overflow-y-auto space-y-8">
              <div className="flex justify-between items-center">
                <h4 className="text-xl font-black text-slate-900">Guides Recommandés</h4>
                <button onClick={() => setSelectedActivityForGuide(null)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {matchingGuidesForActivity.length > 0 ? matchingGuidesForActivity.map(guide => (
                  <button 
                    key={guide.id}
                    onClick={() => handleSelectGuide(guide)}
                    className="group bg-slate-50 p-6 rounded-3xl border border-slate-100 hover:border-emerald-500 hover:bg-white transition-all text-left space-y-4 hover:shadow-xl transform hover:-translate-y-1"
                  >
                    <div className="flex items-center gap-4">
                      <img src={guide.image} className="w-16 h-16 rounded-2xl object-cover border-4 border-white shadow-sm" alt={guide.name} />
                      <div className="space-y-1">
                        <p className="font-black text-slate-900">{guide.name}</p>
                        <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">{guide.experience} d'expérience</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {guide.languages.slice(0, 2).map((lang, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-white text-[9px] font-black text-slate-400 rounded-md border border-slate-100">{lang}</span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sélectionner</span>
                      <div className="w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-emerald-200">
                        <ArrowRight size={16} />
                      </div>
                    </div>
                  </button>
                )) : (
                   <div className="col-span-full py-12 text-center text-slate-400 italic">
                     Aucun guide spécifique trouvé pour ce type d'activité.
                   </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 1. Header Section */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">{t('nav.activities')}</h1>
        <p className="text-slate-600 text-lg leading-relaxed">
          Découvrez notre catalogue complet de {baseActivities.length} expériences immersives adaptées à toutes vos envies.
        </p>
      </div>

      {/* 2. Sticky Filter Bar */}
      <div className="sticky top-20 z-40 py-6 -mx-4 px-4 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-center flex-wrap gap-2 sm:gap-4">
          {[
            { id: 'All', label: t('nav.explorer'), icon: <Sparkles size={16}/> },
            { id: 'Sport', label: 'Sports', icon: <Waves size={16}/> },
            { id: 'Culture', label: t('cat.culture'), icon: <MapPin size={16}/> },
            { id: 'Nature', label: t('cat.nature'), icon: <TreePine size={16}/> }
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id as any)}
              className={`px-6 py-4 rounded-[1.5rem] text-xs sm:text-sm font-black flex items-center gap-3 transition-all transform hover:scale-105 active:scale-95 whitespace-nowrap ${
                filter === cat.id 
                ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-200 ring-2 ring-emerald-500 ring-offset-2' 
                : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200 shadow-sm'
              }`}
            >
              {cat.icon}
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Activities Grid */}
      <div className="space-y-12">
        <div className="text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
             {filteredActivities.length} {t('nav.activities').toLowerCase()} trouvées
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredActivities.map(act => (
            <div key={act.id} className="flex flex-col sm:flex-row bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group border border-slate-100">
              <div className="sm:w-2/5 h-64 sm:h-auto overflow-hidden relative">
                <img src={act.image} alt={act.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-emerald-600 text-[10px] font-black rounded-full uppercase tracking-widest shadow-lg">
                    {act.type}
                  </span>
                </div>
                <button onClick={() => handleShare(act)} className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-md text-slate-900 rounded-full hover:bg-emerald-600 hover:text-white transition-all shadow-md">
                  <Share2 size={16} />
                </button>
              </div>
              <div className="sm:w-3/5 p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                      <MapPin size={12} className="text-emerald-500" />
                      {act.region}
                    </div>
                    <div className="text-emerald-900 font-black">
                      <span className="text-xl">{formatPrice(act.price)}</span>
                      <span className="text-xs ml-1">FCFA</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 group-hover:text-emerald-600 transition-colors leading-tight">
                    {act.name}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 italic">
                    "{act.description}"
                  </p>
                </div>
                <div className="pt-6 border-t border-slate-50">
                  <button 
                    onClick={() => handleBookingStart(act)}
                    className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all shadow-lg flex items-center justify-center gap-3 transform group-hover:-translate-y-1"
                  >
                    <Calendar size={18} />
                    {t('nav.book')}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ActivitiesPage;
