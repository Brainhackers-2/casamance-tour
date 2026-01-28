import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { LOCATIONS } from '../data';
import { MapPin, ArrowLeft, Calendar, Info, Share2, Facebook, Instagram, Twitter } from 'lucide-react';

const LocationDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = LOCATIONS.find(loc => loc.id === id);

  if (!location) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Lieu non trouvé</h1>
        <p className="text-slate-600">Le lieu que vous recherchez n'existe pas ou a été déplacé.</p>
        <button onClick={() => navigate('/visit')} className="text-emerald-600 font-bold underline">
          Retour à la liste
        </button>
      </div>
    );
  }

  const handleShare = async () => {
    const shareData = {
      title: `Casamance Tour - ${location.name}`,
      text: `Découvrez ce lieu magnifique en Casamance : ${location.name}`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Erreur de partage:', err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Lien du lieu copié dans le presse-papier !');
    }
  };

  const bookingUrl = `/booking?type=Découverte&item=${encodeURIComponent('Visite : ' + location.name)}&region=${encodeURIComponent(location.region)}`;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-in fade-in duration-500">
      <button 
        onClick={() => navigate('/visit')}
        className="flex items-center gap-2 text-slate-600 hover:text-emerald-600 font-medium transition-colors"
      >
        <ArrowLeft size={18} />
        Retour aux visites
      </button>

      <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100">
        <div className="relative h-[40vh] md:h-[60vh]">
          <img 
            src={location.image} 
            alt={location.name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          <div className="absolute bottom-8 left-8 text-white space-y-2">
            <span className="px-3 py-1 bg-emerald-500 text-white text-xs font-bold rounded-full uppercase tracking-widest">
              {location.category}
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold">{location.name}</h1>
            <div className="flex items-center gap-2 text-white/90 font-medium">
              <MapPin size={20} />
              {location.city}, {location.region}
            </div>
          </div>
        </div>

        <div className="p-8 md:p-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                <Info className="text-emerald-600" />
                À propos de ce lieu
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed whitespace-pre-line">
                {location.description}
                {"\n\n"}
                Découvrez la richesse culturelle et naturelle de la {location.region}. 
                Que vous soyez passionné d'histoire ou amoureux de la nature, {location.name} 
                offre un cadre exceptionnel pour une immersion totale dans l'esprit de la Casamance.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <h4 className="font-bold text-slate-900 mb-2">Meilleure période</h4>
                <p className="text-sm text-slate-600">De Novembre à Mai pour profiter du climat sec et ensoleillé.</p>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <h4 className="font-bold text-slate-900 mb-2">Recommandation</h4>
                <p className="text-sm text-slate-600">Prévoir une journée entière pour explorer pleinement les environs.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-emerald-50 p-8 rounded-3xl border border-emerald-100 sticky top-24 space-y-6">
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-emerald-900">Prêt à partir ?</h3>
                <p className="text-sm text-emerald-700">Réservez un guide ou un transport pour visiter ce lieu unique.</p>
              </div>
              
              <Link 
                to={bookingUrl}
                className="w-full py-4 bg-emerald-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-emerald-200 hover:bg-emerald-500 transition-all"
              >
                <Calendar size={18} />
                Réserver une visite
              </Link>

              <div className="pt-4 border-t border-emerald-100">
                <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest text-center mb-4">
                  Partager ce lieu
                </p>
                <button 
                  onClick={handleShare}
                  className="w-full py-3 bg-white text-emerald-600 rounded-xl font-bold flex items-center justify-center gap-2 border border-emerald-200 hover:bg-emerald-50 transition-all shadow-sm"
                >
                  <Share2 size={18} /> Envoyer à un ami
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationDetailPage;