
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Waves, TreePine, Mountain, MapPin, ArrowRight, Compass, Calendar, Play, Film, Sparkles, Monitor } from 'lucide-react';
import { LOCATIONS, DISCOVERY_REGIONS } from '../data';
import { Location } from '../types';
import OptimizedImage from '../components/OptimizedImage';
import { supabase } from '../supabase';

const IconMap = {
  Waves: <Waves className="text-blue-500" size={40} />,
  TreePine: <TreePine className="text-emerald-600" size={40} />,
  Mountain: <Mountain className="text-amber-600" size={40} />
};

const DiscoveryPage: React.FC = () => {
  const [activeRegionId, setActiveRegionId] = useState<string>('basse');
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [regionVideos, setRegionVideos] = useState<any>({
    basse: "https://www.youtube.com/embed/S2p-yW7v1Ww?rel=0&autoplay=0",
    moyenne: "https://www.youtube.com/embed/S2p-yW7v1Ww?rel=0&autoplay=0",
    haute: "https://www.youtube.com/embed/S2p-yW7v1Ww?rel=0&autoplay=0"
  });
  
  const selectedRegion = DISCOVERY_REGIONS.find(r => r.id === activeRegionId) || DISCOVERY_REGIONS[0];
  const regionalLocations = LOCATIONS.filter(loc => loc.region === selectedRegion.dbName);

  useEffect(() => {
    const fetchRegionVideos = async () => {
      const { data } = await supabase.from('site_configs').select('*').in('key', ['video_basse', 'video_moyenne', 'video_haute']);
      if (data) {
        const videoMap = data.reduce((acc: any, curr: any) => {
          const key = curr.key.replace('video_', '');
          acc[key] = curr.value;
          return acc;
        }, {});
        setRegionVideos((prev: any) => ({ ...prev, ...videoMap }));
      }
    };
    fetchRegionVideos();

    const timer = setInterval(() => {
      setCurrentImgIndex((prev) => (prev + 1) % selectedRegion.mainImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [selectedRegion, currentImgIndex]);

  useEffect(() => {
    setCurrentImgIndex(0);
  }, [activeRegionId]);

  const getBookingUrl = (loc: Location) => {
    return `/booking?type=Découverte&item=${encodeURIComponent('Visite : ' + loc.name)}&region=${encodeURIComponent(loc.region)}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 space-y-24">
      {/* Header */}
      <div className="text-center space-y-6 max-w-3xl mx-auto">
        <h1 className="text-5xl font-black text-slate-900 tracking-tight">Terres de Casamance</h1>
        <p className="text-slate-600 text-lg leading-relaxed font-medium">
          Chaque territoire possède son âme, ses rythmes et ses secrets. Sélectionnez une région pour explorer ses trésors en images et en vidéos.
        </p>
      </div>

      {/* Region Selector Tabs */}
      <div className="flex justify-center gap-3 sm:gap-6 flex-wrap">
        {DISCOVERY_REGIONS.map(r => (
          <button 
            key={r.id}
            onClick={() => setActiveRegionId(r.id)}
            className={`px-8 py-4 rounded-2xl text-sm font-black transition-all transform hover:scale-105 ${
              activeRegionId === r.id 
              ? 'bg-emerald-600 text-white shadow-2xl shadow-emerald-200 ring-2 ring-emerald-500 ring-offset-4' 
              : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            {r.title}
          </button>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 space-y-24">
        {/* Section 1: Intro & Features & Slideshow */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="flex items-center gap-5">
              <div className="p-4 bg-white shadow-xl rounded-2xl border border-slate-100 transform -rotate-3">
                {IconMap[selectedRegion.iconName]}
              </div>
              <div>
                <h2 className="text-4xl font-black text-slate-900 tracking-tight">{selectedRegion.title}</h2>
                <p className="text-emerald-600 font-bold uppercase tracking-widest text-xs mt-1">{selectedRegion.subtitle}</p>
              </div>
            </div>
            <p className="text-xl text-slate-600 leading-relaxed font-medium">{selectedRegion.mainDescription}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {selectedRegion.features.map((feat, i) => (
                <div key={i} className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm hover:border-emerald-200 transition-colors">
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2"><div className="w-2 h-2 bg-emerald-500 rounded-full"></div>{feat.name}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{feat.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative rounded-[4rem] overflow-hidden shadow-2xl h-[600px] border-8 border-white bg-slate-100">
            {selectedRegion.mainImages.map((img, index) => (
              <div key={index} className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentImgIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
                <OptimizedImage src={img} className="w-full h-full object-cover" alt={`${selectedRegion.title}`} priority={index === 0} />
              </div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent z-20"></div>
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-30">
              {selectedRegion.mainImages.map((_, i) => (
                <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === currentImgIndex ? 'w-8 bg-emerald-500' : 'w-2 bg-white/50'}`}></div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 2: Visions en Mouvement */}
        <div className="bg-emerald-900 rounded-[4rem] p-12 md:p-20 text-white relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-widest border border-white/20">
                <Film size={14} /> Visions en Mouvement
              </div>
              <h3 className="text-4xl font-black">L'atmosphère de la {selectedRegion.title}</h3>
              <p className="text-emerald-100/80 text-lg leading-relaxed">
                Plongez dans l'immersion totale. Regardez nos reportages exclusifs pour ressentir le rythme de la {selectedRegion.title} avant même d'y arriver.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-3">
                  <Monitor size={20} className="text-emerald-400" />
                  <span className="text-sm font-bold">Lecteur HD</span>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-3">
                  <Sparkles size={20} className="text-amber-400" />
                  <span className="text-sm font-bold">Son immersif</span>
                </div>
              </div>
            </div>
            <div className="relative aspect-video rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white/10 bg-slate-900 group">
              {regionVideos[activeRegionId]?.includes('youtube.com') ? (
                <iframe 
                  key={activeRegionId}
                  src={regionVideos[activeRegionId]} 
                  className="w-full h-full border-none"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title={`Vidéo immersive : ${selectedRegion.title}`}
                />
              ) : (
                <video 
                  key={activeRegionId}
                  src={regionVideos[activeRegionId]} 
                  autoPlay 
                  muted 
                  loop 
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          </div>
          {/* Background decoration */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-[100px]"></div>
        </div>

        {/* Section 3: Dynamic Locations Grid */}
        <div className="space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-100 pb-8">
            <div className="space-y-2">
              <h3 className="text-3xl font-black text-slate-900">Incontournables de {selectedRegion.title}</h3>
              <p className="text-slate-500 font-medium">Lieux phares à visiter absolument lors de votre passage.</p>
            </div>
            <Link to="/visit" className="flex items-center gap-2 text-emerald-600 font-bold hover:gap-4 transition-all group">
              Voir tous les lieux <ArrowRight size={20} className="transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regionalLocations.map((loc) => (
              <div key={loc.id} className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl border border-slate-100 transition-all duration-500 flex flex-col h-full">
                <Link to={`/visit/${loc.id}`} className="relative h-64 overflow-hidden block">
                  <OptimizedImage src={loc.image} alt={loc.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute top-6 right-6"><span className="px-4 py-2 bg-white/90 backdrop-blur-md text-emerald-600 text-[10px] font-bold rounded-full uppercase tracking-widest shadow-lg">{loc.category}</span></div>
                </Link>
                <div className="p-8 space-y-4 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest mb-2"><MapPin size={12} />{loc.city}</div>
                    <Link to={`/visit/${loc.id}`} className="block"><h4 className="text-2xl font-black text-slate-900 group-hover:text-emerald-600 transition-colors mb-2">{loc.name}</h4></Link>
                    <p className="text-slate-500 text-sm line-clamp-2 leading-relaxed">{loc.description}</p>
                  </div>
                  <div className="pt-6 flex items-center gap-2">
                    <Link to={`/visit/${loc.id}`} className="flex-1 py-3 px-4 bg-slate-50 text-slate-600 rounded-xl font-bold text-xs text-center hover:bg-slate-100 transition-colors flex items-center justify-center gap-2">Détails <Compass size={14} /></Link>
                    <Link to={getBookingUrl(loc)} className="flex-1 py-3 px-4 bg-emerald-600 text-white rounded-xl font-bold text-xs text-center hover:bg-emerald-500 transition-colors shadow-lg shadow-emerald-100 flex items-center justify-center gap-2">Réserver <Calendar size={14} /></Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscoveryPage;
