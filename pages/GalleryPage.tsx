
import React, { useState } from 'react';
import { X, Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';
import { useTranslation } from '../LanguageContext';

const GalleryPage: React.FC = () => {
  const { t } = useTranslation();
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-5xl font-black text-slate-900 tracking-tight">{t('gallery.title')}</h1>
        <p className="text-slate-600 text-lg font-medium italic">
          {t('gallery.subtitle')}
        </p>
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
        {GALLERY_ITEMS.map((item) => (
          <div 
            key={item.id} 
            className="group relative overflow-hidden rounded-[2rem] cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100"
            onClick={() => setSelectedImg(item.img)}
          >
            <img 
              src={item.img} 
              alt={item.title} 
              className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-emerald-900/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center gap-3 text-white p-6 text-center">
              <div className="p-3 bg-white/20 backdrop-blur-md rounded-full border border-white/30 transform scale-75 group-hover:scale-100 transition-transform duration-500">
                <Maximize2 size={24} />
              </div>
              <h4 className="font-black text-lg uppercase tracking-wider">{item.title}</h4>
              <p className="text-xs text-emerald-100 opacity-80">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedImg && (
        <div 
          className="fixed inset-0 z-[100] bg-slate-900/98 backdrop-blur-xl flex flex-col items-center justify-center p-4 animate-in fade-in duration-300"
          onClick={() => setSelectedImg(null)}
        >
          <button 
            className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors p-2"
            onClick={() => setSelectedImg(null)}
          >
            <X size={48} />
          </button>
          
          <div className="max-w-6xl w-full flex items-center justify-center p-4">
            <img 
              src={selectedImg} 
              alt="Vue agrandie" 
              className="max-w-full max-h-[85vh] rounded-3xl shadow-2xl object-contain animate-in zoom-in duration-500 border-4 border-white/10"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
          
          <p className="mt-8 text-white/40 font-black uppercase tracking-widest text-[10px]">
            Cliquez n'importe où pour fermer
          </p>
        </div>
      )}

      <div className="py-20 text-center">
        <div className="bg-emerald-50 rounded-[4rem] p-12 md:p-20 space-y-8 border border-emerald-100">
          <h2 className="text-3xl font-black text-emerald-900 italic">Vivez ces images en vrai</h2>
          <p className="text-slate-600 max-w-xl mx-auto font-medium">
            Toutes ces photos ont été prises par nos guides et voyageurs. Réservez votre propre excursion pour créer vos souvenirs.
          </p>
          <div className="flex justify-center">
             <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="px-10 py-5 bg-emerald-600 text-white rounded-full font-black shadow-xl shadow-emerald-200 hover:bg-emerald-500 transition-all transform hover:-translate-y-1">
               {t('hero.cta.start')}
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GalleryPage;
