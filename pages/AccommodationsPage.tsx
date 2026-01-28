import React, { useState } from 'react';
import { ACCOMMODATIONS } from '../data';
import { Bed, Star, MapPin, Check, Info, X, ChevronLeft, ChevronRight, Maximize2, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Accommodation } from '../types';
import { useTranslation } from '../LanguageContext';

const AccommodationsPage: React.FC = () => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<'All' | 'Hôtel' | 'Campement' | 'Éco-Lodge'>('All');
  const [selectedGallery, setSelectedGallery] = useState<{acc: Accommodation, index: number} | null>(null);

  const filtered = filter === 'All' ? ACCOMMODATIONS : ACCOMMODATIONS.filter(a => a.type === filter);

  const getGallery = (acc: Accommodation) => [
    acc.image,
    `https://picsum.photos/seed/${acc.id}-1/800/600`,
    `https://picsum.photos/seed/${acc.id}-2/800/600`,
    `https://picsum.photos/seed/${acc.id}-3/800/600`,
  ];

  const handleShare = async (acc: Accommodation) => {
    const shareData = {
      title: `Hébergement Casamance : ${acc.name}`,
      text: `J'ai trouvé cet endroit incroyable pour dormir en Casamance : ${acc.name} (${acc.type})`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Lien de la page copié !');
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedGallery) return;
    const gallery = getGallery(selectedGallery.acc);
    setSelectedGallery({
      ...selectedGallery,
      index: (selectedGallery.index - 1 + gallery.length) % gallery.length
    });
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedGallery) return;
    const gallery = getGallery(selectedGallery.acc);
    setSelectedGallery({
      ...selectedGallery,
      index: (selectedGallery.index + 1) % gallery.length
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h1 className="text-4xl font-bold text-slate-900">{t('accommodations.title')}</h1>
        <p className="text-slate-600">
          {t('accommodations.subtitle')}
        </p>
      </div>

      <div className="flex justify-center flex-wrap gap-4">
        {['All', 'Hôtel', 'Campement', 'Éco-Lodge'].map(type => (
          <button
            key={type}
            onClick={() => setFilter(type as any)}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
              filter === type 
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20' 
              : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            {type === 'All' ? t('visit.all') : type}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {filtered.map((acc) => (
          <div key={acc.id} className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl border border-slate-100 transition-all duration-500">
            <div 
              className="relative h-72 overflow-hidden cursor-pointer group"
              onClick={() => setSelectedGallery({ acc, index: 0 })}
              aria-label="Voir la galerie photos"
            >
              <img 
                src={acc.image} 
                alt={acc.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <div className="bg-white/20 backdrop-blur-md p-4 rounded-full text-white border border-white/30 transform scale-90 group-hover:scale-100 transition-transform">
                    <Maximize2 size={32} />
                 </div>
              </div>
              <div className="absolute top-6 left-6 flex gap-2 pointer-events-none">
                <span className="px-4 py-2 bg-white/90 backdrop-blur-md text-emerald-900 text-[10px] font-bold rounded-full uppercase tracking-widest shadow-lg">
                  {acc.type}
                </span>
              </div>
              
              <button 
                onClick={(e) => { e.stopPropagation(); handleShare(acc); }}
                className="absolute top-6 right-6 p-3 bg-white/90 backdrop-blur-md text-slate-900 rounded-full hover:bg-emerald-600 hover:text-white transition-all shadow-md z-10"
                title="Partager l'hébergement"
              >
                <Share2 size={18} />
              </button>

              <div className="absolute bottom-4 right-6 bg-black/50 text-white text-[10px] font-bold px-3 py-1 rounded-full backdrop-blur-sm pointer-events-none">
                Cliquer pour voir les photos
              </div>
            </div>

            <div className="p-8 space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">{acc.name}</h3>
                  <div className="flex items-center gap-1 text-amber-500 mt-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={14} fill={i < acc.rating ? 'currentColor' : 'none'} />
                    ))}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-tighter">À partir de</p>
                  <p className="text-xl font-extrabold text-emerald-600">{acc.priceRange.split(' - ')[0]}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {acc.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                    <div className="w-5 h-5 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600">
                      <Check size={12} />
                    </div>
                    {feature}
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-slate-50 flex items-center gap-4">
                <Link 
                  to={`/booking?type=Hébergement&item=${encodeURIComponent(acc.name)}&region=${encodeURIComponent(acc.region)}`}
                  className="flex-1 py-4 bg-emerald-600 text-white rounded-2xl font-bold text-center hover:bg-emerald-500 transition-colors shadow-lg shadow-emerald-200"
                >
                  {t('nav.book')}
                </Link>
                <button className="p-4 bg-slate-50 text-slate-400 rounded-2xl hover:text-emerald-600 hover:bg-emerald-50 transition-colors">
                  <Info size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedGallery && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 animate-in fade-in duration-300"
          onClick={() => setSelectedGallery(null)}
        >
          <button 
            className="absolute top-8 right-8 text-white/70 hover:text-white transition-colors z-[110]"
            onClick={() => setSelectedGallery(null)}
          >
            <X size={48} />
          </button>

          <div className="relative w-full max-w-5xl aspect-video flex items-center justify-center group/modal">
            <button 
              onClick={handlePrev}
              className="absolute left-4 z-[110] p-4 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md transition-all opacity-0 group-hover/modal:opacity-100"
            >
              <ChevronLeft size={32} />
            </button>
            
            <img 
              src={getGallery(selectedGallery.acc)[selectedGallery.index]} 
              alt={`${selectedGallery.acc.name} photo ${selectedGallery.index + 1}`}
              className="max-w-full max-h-full rounded-2xl shadow-2xl object-contain animate-in zoom-in duration-300 select-none"
              onClick={(e) => e.stopPropagation()}
            />

            <button 
              onClick={handleNext}
              className="absolute right-4 z-[110] p-4 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md transition-all opacity-0 group-hover/modal:opacity-100"
            >
              <ChevronRight size={32} />
            </button>
          </div>

          <div className="mt-8 text-center text-white space-y-2" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-2xl font-bold">{selectedGallery.acc.name}</h3>
            <p className="text-white/60 text-sm font-medium uppercase tracking-widest">
              Image {selectedGallery.index + 1} / {getGallery(selectedGallery.acc).length}
            </p>
            <div className="flex gap-2 justify-center mt-4">
              {getGallery(selectedGallery.acc).map((img, i) => (
                <button 
                  key={i}
                  onClick={() => setSelectedGallery({ ...selectedGallery, index: i })}
                  className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${selectedGallery.index === i ? 'border-emerald-500 scale-110' : 'border-transparent opacity-40'}`}
                >
                  <img src={img} className="w-full h-full object-cover" alt="" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccommodationsPage;