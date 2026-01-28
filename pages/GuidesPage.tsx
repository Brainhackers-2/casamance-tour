import React from 'react';
import { GUIDES } from '../data';
import { MapPin, Star, Languages, Award, Calendar, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../LanguageContext';

const GuidesPage: React.FC = () => {
  const { t } = useTranslation();

  const handleShare = async (guide: any) => {
    const shareData = {
      title: `Guide Casamance : ${guide.name}`,
      text: `Je te recommande ce guide local expert en Casamance : ${guide.name}. Il parle ${guide.languages.join(', ')}.`,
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

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-16">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900">{t('guides.title')}</h1>
        <p className="text-slate-600 text-lg">
          {t('guides.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {GUIDES.map((guide) => (
          <div key={guide.id} className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col sm:flex-row gap-8 hover:shadow-xl transition-all group relative">
            
            <button 
              onClick={() => handleShare(guide)}
              className="absolute top-4 right-4 p-2.5 bg-slate-50 text-slate-400 rounded-xl hover:bg-emerald-600 hover:text-white transition-all shadow-sm"
              title="Recommander ce guide"
            >
              <Share2 size={18} />
            </button>

            <div className="sm:w-1/3">
              <div className="relative">
                <img 
                  src={guide.image} 
                  alt={guide.name} 
                  className="w-full aspect-square object-cover rounded-2xl shadow-md group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute -bottom-3 -right-3 bg-emerald-600 text-white p-2 rounded-xl shadow-lg">
                  <Award size={20} />
                </div>
              </div>
            </div>

            <div className="sm:w-2/3 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">{guide.name}</h3>
                  <p className="flex items-center gap-1 text-emerald-600 font-medium text-sm">
                    <MapPin size={14} />
                    Expert {guide.region}
                  </p>
                </div>
                <div className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-lg text-xs font-bold mr-8">
                  {guide.experience} d'exp.
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-slate-600 text-sm">
                  <Languages size={16} className="text-slate-400" />
                  <span className="font-medium">Langues :</span> {guide.languages.join(', ')}
                </div>
                <div className="flex flex-wrap gap-2">
                  {guide.specialty.map((s, i) => (
                    <span key={i} className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex gap-4">
                <Link 
                  to={`/booking?type=Guide&item=${encodeURIComponent(guide.name)}&region=${encodeURIComponent(guide.region)}`}
                  className="flex-1 py-3 bg-emerald-600 text-white rounded-xl font-bold text-center hover:bg-emerald-500 transition-colors shadow-lg shadow-emerald-200"
                >
                  {t('nav.book')} {guide.name.split(' ')[0]}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 rounded-[3rem] p-12 text-center text-white relative overflow-hidden">
        <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold">Pourquoi prendre un guide ?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8">
            <div className="space-y-2">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="text-emerald-400" />
              </div>
              <h4 className="font-bold">Sécurité</h4>
              <p className="text-xs text-slate-400">Voyagez sereinement hors des sentiers battus.</p>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Languages className="text-emerald-400" />
              </div>
              <h4 className="font-bold">Interprète</h4>
              <p className="text-xs text-slate-400">Facilitez vos échanges avec les populations locales.</p>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="text-emerald-400" />
              </div>
              <h4 className="font-bold">Logistique</h4>
              <p className="text-xs text-slate-400">Il s'occupe de tout pour que vous profitiez.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuidesPage;