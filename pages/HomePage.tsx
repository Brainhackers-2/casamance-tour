import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ArrowRight, MapPin, Compass, Camera, Utensils, Star, Calendar, Bed, Sparkles, X, UserCheck, Play, Film
} from 'lucide-react';
import { HERO_SLIDES, GALLERY_ITEMS, DISHES, DRINKS, ACTIVITIES, ACCOMMODATIONS, GUIDES } from '../data';
import { useTranslation } from '../LanguageContext';
import { Activity } from '../types';
import OptimizedImage from '../components/OptimizedImage';

const HomePage: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [gastroIndex, setGastroIndex] = useState(0);
  const [galleryStartIndex, setGalleryStartIndex] = useState(0);
  const [selectedActivityForGuide, setSelectedActivityForGuide] = useState<Activity | null>(null);
  const [showHeroVideoModal, setShowHeroVideoModal] = useState(false);
  
  const { t } = useTranslation();
  const navigate = useNavigate();

  const combinedGastroItems = [...DISHES, ...DRINKS];

  const homeActivities = [
    ...ACTIVITIES.filter(a => a.type === 'Sport').slice(0, 1),
    ...ACTIVITIES.filter(a => a.type === 'Culture').slice(0, 3),
  ];

  const matchingGuidesForActivity = selectedActivityForGuide 
    ? GUIDES.filter(g => g.specialty.includes(selectedActivityForGuide.type as any))
    : [];

  const handleBookingStart = (act: Activity) => {
    setSelectedActivityForGuide(act);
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

  const homeAccommodations = [
    ...ACCOMMODATIONS.filter(acc => acc.type === 'Hôtel').slice(0, 2),
    ...ACCOMMODATIONS.filter(acc => acc.type === 'Campement').slice(0, 1),
    ...ACCOMMODATIONS.filter(acc => acc.type === 'Éco-Lodge').slice(0, 1),
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const gastroTimer = setInterval(() => {
      setGastroIndex((prev) => (prev + 1));
    }, 4000);
    return () => clearInterval(gastroTimer);
  }, []);

  useEffect(() => {
    const galleryTimer = setInterval(() => {
      setGalleryStartIndex((prev) => (prev + 8) % GALLERY_ITEMS.length);
    }, 4000);
    return () => clearInterval(galleryTimer);
  }, []);

  const currentDish1 = DISHES[gastroIndex % DISHES.length];
  const currentGastroItem = combinedGastroItems[gastroIndex % combinedGastroItems.length];
  const displayGalleryItems = Array.from({ length: 8 }).map((_, i) => 
    GALLERY_ITEMS[(galleryStartIndex + i) % GALLERY_ITEMS.length]
  );

  return (
    <div className="space-y-24 pb-20">
      {/* Video Modal Overlay (YouTube remains accessible via button) */}
      {showHeroVideoModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/95 backdrop-blur-2xl animate-in fade-in duration-300 p-4">
          <div className="relative w-full max-w-6xl aspect-video rounded-[3rem] overflow-hidden shadow-[0_0_100px_rgba(16,185,129,0.3)] border-4 border-white/10">
            <button 
              onClick={() => setShowHeroVideoModal(false)}
              className="absolute top-6 right-6 z-20 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md transition-all"
            >
              <X size={24} />
            </button>
            <iframe 
              src="https://www.youtube.com/embed/S2p-yW7v1Ww?autoplay=1&rel=0" 
              className="w-full h-full"
              allow="autoplay; encrypted-media"
              allowFullScreen
              title="Casamance Tour Preview"
            />
          </div>
        </div>
      )}

      {/* Guide Selection Overlay */}
      {selectedActivityForGuide && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-4xl rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row animate-in zoom-in duration-300 max-h-[90vh]">
            <div className="md:w-1/3 bg-emerald-900 p-8 text-white space-y-6">
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center shadow-lg mb-4">
                <UserCheck size={32} />
              </div>
              <h3 className="text-2xl font-black leading-tight">Choisissez votre expert</h3>
              <p className="text-emerald-100/80 text-sm leading-relaxed">
                Pour vivre pleinement cette expérience de <strong>{selectedActivityForGuide.name}</strong>, sélectionnez l'un de nos guides spécialisés en <strong>{selectedActivityForGuide.type}</strong>.
              </p>
              <button 
                onClick={() => setSelectedActivityForGuide(null)}
                className="w-full py-4 border-2 border-emerald-700 text-emerald-100 rounded-2xl font-bold hover:bg-emerald-800 transition-all text-sm"
              >
                Annuler
              </button>
            </div>
            <div className="md:w-2/3 p-8 md:p-12 overflow-y-auto space-y-8 text-left">
              <div className="flex justify-between items-center">
                <h4 className="text-xl font-black text-slate-900">Guides Recommandés</h4>
                <button onClick={() => setSelectedActivityForGuide(null)} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-900">
                  <X size={24} />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {matchingGuidesForActivity.map(guide => (
                  <button key={guide.id} onClick={() => handleSelectGuide(guide)} className="group bg-slate-50 p-6 rounded-3xl border border-slate-100 hover:border-emerald-50 hover:bg-white transition-all text-left space-y-4 hover:shadow-xl transform hover:-translate-y-1">
                    <div className="flex items-center gap-4">
                      <OptimizedImage src={guide.image} className="w-16 h-16 rounded-2xl border-4 border-white shadow-sm" alt={guide.name} />
                      <div className="space-y-1">
                        <p className="font-black text-slate-900">{guide.name}</p>
                        <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">{guide.experience} d'expérience</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sélectionner</span>
                      <div className="w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-emerald-200"><ArrowRight size={16} /></div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 1. HERO SECTION - NOW ONLY IMAGES */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          {HERO_SLIDES.map((slide, index) => (
            <div 
              key={index}
              className={`absolute inset-0 transition-all duration-[1000ms] ease-in-out transform ${
                index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
              }`}
            >
              <OptimizedImage src={slide.image} alt={t(`hero.${index}.title`)} className="w-full h-full object-cover" />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-slate-950/60"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-8">
          <span className="inline-block px-4 py-2 bg-emerald-500/20 backdrop-blur-md border border-emerald-500/30 text-emerald-400 text-xs font-bold rounded-full uppercase tracking-widest animate-in slide-in-from-bottom duration-700">
            {t(`hero.${currentSlide}.tag`)}
          </span>
          <h1 className="text-5xl md:text-8xl font-extrabold text-white leading-tight drop-shadow-2xl animate-in slide-in-from-bottom duration-1000">
            {t(`hero.${currentSlide}.title`)} <br/>
            <span className="text-emerald-400 italic font-serif">{t(`hero.${currentSlide}.subtitle`)}</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 font-medium max-w-2xl mx-auto drop-shadow-lg">
            {t(`hero.${currentSlide}.desc`)}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            <Link to="/discovery" className="w-full sm:w-auto px-10 py-5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full font-bold transition-all shadow-2xl flex items-center justify-center gap-2">
              {t('hero.cta.start')} <Compass size={20} />
            </Link>
            <button 
              onClick={() => setShowHeroVideoModal(true)}
              className="w-full sm:w-auto px-10 py-5 bg-white/10 backdrop-blur-xl border border-white/20 text-white rounded-full font-bold transition-all shadow-xl flex items-center justify-center gap-2 hover:bg-white/20"
            >
              <Play size={20} className="fill-current" /> Voir le film
            </button>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {HERO_SLIDES.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrentSlide(i)}
              className={`h-1.5 rounded-full transition-all duration-500 ${i === currentSlide ? 'w-8 bg-emerald-500' : 'w-2 bg-white/30 hover:bg-white/50'}`}
            />
          ))}
        </div>
      </section>

      {/* 2. DÉCOUVERTE DES RÉGIONS */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div className="space-y-4">
            <h2 className="text-4xl font-black text-slate-900">{t('home.regions.title')}</h2>
            <p className="text-slate-600 max-w-xl font-medium">{t('home.regions.desc')}</p>
          </div>
          <Link to="/discovery" className="group flex items-center gap-2 text-emerald-600 font-bold">
            {t('nav.discovery')} <ArrowRight className="transition-transform group-hover:translate-x-2" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { id: 'basse', img: 'https://i.pinimg.com/1200x/81/54/3d/81543d7cd858bdb1cc52e473339be7e9.jpg' },
            { id: 'moyenne', img: 'https://www.au-senegal.com/IMG/jpg/banta_baatoo_lodge_sedhiou_24_.jpg' },
            { id: 'haute', img: 'https://www.koldanews.com/wp-content/uploads/2020/04/kd-ville.jpg' }
          ].map((r, i) => (
            <Link key={i} to="/discovery" className="group relative h-[450px] overflow-hidden rounded-[2.5rem] shadow-xl">
              <OptimizedImage src={r.img} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={t(`region.${r.id}.name`)} />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80"></div>
              <div className="absolute bottom-8 left-8 text-white">
                <p className="text-emerald-400 text-xs font-bold uppercase tracking-widest mb-1">{t(`region.${r.id}.desc`)}</p>
                <h3 className="text-2xl font-black">{t(`region.${r.id}.name`)}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. SECTION VIDÉO IMMERSIVE (ADAPTÉE EN BLANC) */}
      <section className="bg-white py-24 overflow-hidden relative border-y border-slate-50">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-100 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-100 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10 space-y-16">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-100">
              <Film size={14} /> Expérience Sensorielle
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">La Casamance en Mouvement</h2>
            <p className="text-slate-600 text-lg font-medium">Plongez dans l'ambiance sonore et visuelle de notre région à travers ces courts métrages.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-video rounded-[3.5rem] overflow-hidden shadow-2xl border-8 border-slate-50 group bg-slate-100 cursor-pointer" onClick={() => setShowHeroVideoModal(true)}>
              <img 
                src="https://5afe5a211849786b420d348fdaea7d74.cdn.bubble.io/f1722522911734x967238509210139600/Photo%20Excursion%20-%202024-08-01T162327.398-min.png" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                alt="Vidéo de la Casamance"
              />
              <div className="absolute inset-0 bg-emerald-900/10 flex items-center justify-center group-hover:bg-emerald-900/20 transition-all">
                 <div className="w-20 h-20 bg-emerald-600 rounded-full flex items-center justify-center text-white shadow-2xl transform transition-all group-hover:scale-110">
                    <Play size={32} fill="currentColor" className="ml-1" />
                 </div>
              </div>
              <div className="absolute bottom-8 left-8 p-6 bg-white/80 backdrop-blur-md rounded-3xl border border-white/50 text-slate-900 shadow-xl">
                <p className="text-xs font-black uppercase tracking-widest text-emerald-600 mb-1">Immersion</p>
                <h4 className="text-xl font-bold">Le Chant des Bolongs</h4>
              </div>
            </div>

            <div className="space-y-12">
              {[
                { title: "Traditions vivantes", desc: "Suivez nos guides dans les forêts sacrées au rythme des djembés.", icon: <Sparkles className="text-amber-500" /> },
                { title: "Éveil de la nature", desc: "Observez l'envol des flamants roses au lever du soleil sur le fleuve.", icon: <Camera className="text-emerald-600" /> },
                { title: "L'art du pilon", desc: "Immersion dans les cuisines villageoises où se préparent les secrets de la Teranga.", icon: <Utensils className="text-indigo-600" /> }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100 group-hover:bg-emerald-600 group-hover:border-emerald-500 group-hover:text-white transition-all duration-500 shrink-0 shadow-sm">
                    {item.icon}
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xl font-black text-slate-900 group-hover:text-emerald-600 transition-colors">{item.title}</h4>
                    <p className="text-slate-600 leading-relaxed font-medium">{item.desc}</p>
                  </div>
                </div>
              ))}
              <div className="pt-6">
                <Link to="/gallery" className="inline-flex items-center gap-3 px-8 py-4 bg-emerald-600 text-white rounded-full font-black hover:bg-emerald-500 transition-all shadow-xl shadow-emerald-100">
                  Explorer la Vidéothèque <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ACTIVITÉS - RÉDUIT À 4 ET MISE EN PAGE 2X2 */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div className="space-y-4">
            <h2 className="text-4xl font-black text-slate-900">Expériences Uniques</h2>
            <p className="text-slate-600 max-w-xl font-medium">Plongez au cœur de l'aventure avec nos activités incontournables.</p>
          </div>
          <Link to="/activities" className="group flex items-center gap-2 text-emerald-600 font-bold">
            {t('nav.activities')} <ArrowRight className="transition-transform group-hover:translate-x-2" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {homeActivities.map((act) => (
            <div key={act.id} className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100 flex flex-col group">
              <div className="relative h-72 sm:h-80 overflow-hidden">
                <OptimizedImage src={act.image} alt={act.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-emerald-600 text-[10px] font-black rounded-full uppercase tracking-widest shadow-lg">{act.type}</span>
                </div>
              </div>
              <div className="p-8 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold uppercase tracking-widest"><MapPin size={12} className="text-emerald-500" />{act.region}</div>
                  <h3 className="text-2xl font-black text-slate-900 group-hover:text-emerald-600 transition-colors leading-tight">{act.name}</h3>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                  <span className="text-emerald-700 font-black text-xl">{act.price.toLocaleString()} <span className="text-xs uppercase">FCFA</span></span>
                  <button onClick={() => handleBookingStart(act)} className="p-4 bg-slate-900 text-white rounded-xl hover:bg-emerald-600 transition-all"><Calendar size={20} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. GASTRONOMIE */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-amber-50 rounded-[4rem] p-12 md:p-20 overflow-hidden relative border border-amber-100 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 space-y-8 relative z-10 min-h-[400px] flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-200/50 text-amber-800 rounded-full text-xs font-black uppercase tracking-widest"><Utensils size={14} /> {t('nav.gastronomy')}</div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">{t('home.gastronomy.title')}</h2>
            <div key={currentGastroItem.id} className="space-y-6 animate-in fade-in slide-in-from-bottom duration-1000">
              <div className="flex items-center gap-3"><div className="w-1 h-8 bg-emerald-600 rounded-full"></div><h3 className="text-2xl font-black text-emerald-700">{currentGastroItem.name}</h3></div>
              <p className="text-slate-600 text-lg leading-relaxed font-medium italic">"{currentGastroItem.description}"</p>
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-emerald-600 text-white rounded-2xl font-black text-sm shadow-lg shadow-emerald-100"><Sparkles size={16} className="text-amber-300" />Prix : {currentGastroItem.price}</div>
            </div>
            <div className="pt-4"><Link to="/gastronomy" className="inline-flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-full font-bold hover:bg-emerald-600 transition-all shadow-lg group">{t('nav.explorer')} le menu <ArrowRight className="transition-transform group-hover:translate-x-2" /></Link></div>
          </div>
          <div className="lg:w-1/2 grid grid-cols-2 gap-4">
             <div className="relative h-48 sm:h-64 rounded-3xl overflow-hidden shadow-xl transform -rotate-3 hover:rotate-0 transition-all duration-500"><OptimizedImage key={`dish1-${currentDish1.id}`} src={currentDish1.image} className="w-full h-full object-cover animate-in fade-in duration-1000" alt={currentDish1.name} /></div>
             <div className="relative h-48 sm:h-64 rounded-3xl overflow-hidden shadow-xl transform rotate-3 translate-y-4 hover:rotate-0 transition-all duration-500"><OptimizedImage src={DRINKS[0].image} className="w-full h-full object-cover animate-in fade-in duration-1000" alt="Drink 1" /></div>
             <div className="relative h-48 sm:h-64 rounded-3xl overflow-hidden shadow-xl transform -rotate-6 -translate-y-4 hover:rotate-0 transition-all duration-500"><OptimizedImage src={DRINKS[1].image} className="w-full h-full object-cover animate-in fade-in duration-1000" alt="Drink 2" /></div>
             <div className="relative h-48 sm:h-64 rounded-3xl overflow-hidden shadow-xl transform rotate-6 translate-y-8 hover:rotate-0 transition-all duration-500"><OptimizedImage src={DISHES[1].image} className="w-full h-full object-cover animate-in fade-in duration-1000" alt="Dish 2" /></div>
          </div>
        </div>
      </section>

      {/* 6. HÉBERGEMENTS - RÉDUIT À 4 ET MISE EN PAGE 2X2 */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div className="space-y-4">
            <h2 className="text-4xl font-black text-slate-900">Où Séjourner</h2>
            <p className="text-slate-600 max-w-xl font-medium">Découvrez notre sélection variée : Hôtels, Campements villageois et Éco-lodges.</p>
          </div>
          <Link to="/accommodations" className="group flex items-center gap-2 text-emerald-600 font-bold">{t('nav.accommodations')} <ArrowRight className="transition-transform group-hover:translate-x-2" /></Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {homeAccommodations.map((acc) => (
            <div key={acc.id} className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl border border-slate-100 transition-all duration-500 flex flex-col">
              <div className="relative h-64 sm:h-72 overflow-hidden">
                <OptimizedImage src={acc.image} alt={acc.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-4 left-4 flex gap-2"><span className="px-3 py-1 bg-white/90 backdrop-blur-md text-emerald-900 text-[10px] font-black rounded-full uppercase tracking-widest shadow-lg">{acc.type}</span></div>
              </div>
              <div className="p-8 flex-grow space-y-4">
                <div className="flex justify-between items-start">
                  <div className="space-y-1"><h3 className="text-xl font-black text-slate-900 group-hover:text-emerald-600 transition-colors">{acc.name}</h3><p className="flex items-center gap-1 text-slate-400 text-[10px] font-bold uppercase tracking-widest"><MapPin size={10} className="text-emerald-500" />{acc.region}</p></div>
                  <div className="flex items-center gap-1 text-amber-500 bg-amber-50 px-2 py-1 rounded-lg"><Star size={12} fill="currentColor" /><span className="text-xs font-black">{acc.rating}</span></div>
                </div>
                <div className="pt-4 border-t border-slate-50 flex items-center justify-between"><span className="text-slate-400 text-xs font-bold uppercase tracking-tighter">À partir de</span><Link to={`/booking?type=Hébergement&item=${encodeURIComponent(acc.name)}&region=${encodeURIComponent(acc.region)}`} className="px-6 py-2 bg-emerald-600 text-white text-xs font-black rounded-xl hover:bg-emerald-500 transition-all shadow-md flex items-center gap-2"><Bed size={14} /> {t('nav.book')}</Link></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. GALERIE */}
      <section className="max-w-7xl mx-auto px-4 text-center space-y-12">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest"><Sparkles size={14} /> Instantanés</div>
          <h2 className="text-4xl font-black text-slate-900">{t('nav.gallery')}</h2>
          <p className="text-slate-500 max-w-xl mx-auto italic font-medium">La Casamance sous tous ses angles.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {displayGalleryItems.map((item, idx) => (
            <div key={`${item.id}-${idx}`} className="group relative aspect-square rounded-[2rem] overflow-hidden shadow-md border border-slate-100">
              <OptimizedImage src={item.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 animate-in fade-in duration-1000" alt="" />
            </div>
          ))}
        </div>
        <Link to="/gallery" className="inline-flex items-center gap-2 px-8 py-4 border-2 border-emerald-600 text-emerald-600 font-black rounded-full hover:bg-emerald-600 hover:text-white transition-all shadow-lg shadow-emerald-50">{t('nav.explorer')} <Camera size={20} /></Link>
      </section>
    </div>
  );
};

export default HomePage;