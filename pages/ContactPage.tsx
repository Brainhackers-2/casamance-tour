import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock, ChevronDown, HelpCircle, Map as MapIcon, Building2, CheckCircle2, Globe, Target } from 'lucide-react';
import { useTranslation } from '../LanguageContext';

const ContactPage: React.FC = () => {
  const { t } = useTranslation();
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  
  const mapViews = {
    global: "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1558235.121543883!2d-15.5569!3d12.75!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sfr!2ssn!4v1715600000000!5m2!1sfr!2ssn",
    ziguinchor: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62310.457896504!2d-16.3113!3d12.5843!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xedfe03362a2259%3A0xc07f7f90356c3672!2sZiguinchor!5e0!3m2!1sfr!2ssn!4v1715600000000!5m2!1sfr!2ssn",
    sedhiou: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31114.36424128526!2d-15.5569!3d12.7081!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xec299492161f38d%3A0x7d6a7e089d7b9f3!2sS%C3%A9dhiou!5e0!3m2!1sfr!2ssn!4v1715600000000!5m2!1sfr!2ssn",
    kolda: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31112.44686!2d-14.94!3d12.88!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xec233ef0c6085149%3A0x67a3604f3299443e!2sKolda!5e0!3m2!1sfr!2ssn!4v1715600000000!5m2!1sfr!2ssn"
  };

  const [currentMapView, setCurrentMapView] = useState<keyof typeof mapViews>('global');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  const branches = [
    {
      city: "Ziguinchor (Siège)",
      region: "Basse-Casamance",
      address: "Avenue Jule Ferry, face au port",
      phone: "+221 33 991 12 34"
    },
    {
      city: "Sédhiou",
      region: "Moyenne-Casamance",
      address: "Quartier Doumassou, près du fleuve",
      phone: "+221 33 995 00 11"
    },
    {
      city: "Kolda",
      region: "Haute-Casamance",
      address: "Route de Vélingara, centre-ville",
      phone: "+221 33 996 22 88"
    }
  ];

  const faqs = [
    {
      q: "Comment se passe la réservation ?",
      a: "Une fois votre formulaire envoyé, un conseiller local Casamance Tour examine votre demande. Nous vous envoyons une confirmation de disponibilité et les détails de paiement (virement, Wave ou espèces sur place) sous 24 à 48h."
    },
    {
      q: "Quelle est la meilleure période pour visiter la Casamance ?",
      a: "La saison sèche (novembre à mai) est idéale : le ciel est bleu et les températures sont agréables. La saison des pluies (juillet à septembre) offre des paysages incroyablement verts, mais certaines pistes peuvent être difficiles d'accès."
    },
    {
      q: "La région est-elle sûre pour les voyageurs ?",
      a: "Absolument. La Casamance est une région paisible et accueillante. Nous recommandons simplement d'utiliser des guides locaux pour les zones plus reculées afin de respecter les coutumes locales et d'emprunter les meilleurs itinéraires."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-24">
      <div className="space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h1 className="text-4xl font-black text-slate-900">{t('contact.title')}</h1>
          <p className="text-slate-600 font-medium">{t('contact.subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info Side */}
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 bg-white rounded-3xl shadow-sm border border-slate-100 space-y-3">
                <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                  <Phone size={20} />
                </div>
                <h4 className="font-bold text-slate-900">Standard Unique</h4>
                <p className="text-sm text-slate-500 font-bold">+221 33 991 12 34</p>
              </div>
              <div className="p-6 bg-white rounded-3xl shadow-sm border border-slate-100 space-y-3">
                <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                  <Mail size={20} />
                </div>
                <h4 className="font-bold text-slate-900">Email</h4>
                <p className="text-sm text-slate-500 font-medium">contact@casamancetour.sn</p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Building2 className="text-emerald-600" />
                Nos Antennes Régionales
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {branches.map((b, i) => (
                  <div key={i} className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100 hover:border-emerald-200 transition-colors">
                    <div>
                      <h5 className="font-black text-slate-900 text-sm">{b.city}</h5>
                      <p className="text-xs text-slate-500">{b.address}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">{b.region}</p>
                      <p className="text-xs font-bold text-slate-400">{b.phone}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-emerald-600 p-8 rounded-3xl text-white space-y-4 shadow-xl shadow-emerald-100">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <MessageCircle />
                Support WhatsApp Direct
              </h3>
              <p className="text-emerald-100 text-sm">Réponse rapide de nos guides locaux via notre ligne WhatsApp officielle.</p>
              <a 
                href="https://wa.me/221339911234" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block w-full bg-white text-emerald-600 px-8 py-4 rounded-xl font-black hover:bg-slate-100 transition-all shadow-lg text-center"
              >
                Ouvrir WhatsApp
              </a>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl border border-slate-100">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">{t('contact.form.subject')}</label>
                <select className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none font-medium">
                  <option>Informations générales</option>
                  <option>Réservation de guide</option>
                  <option>Hébergement & Logistique</option>
                  <option>Partenariats</option>
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">{t('booking.form.name')}</label>
                  <input 
                    required
                    type="text"
                    className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">{t('booking.form.email')}</label>
                  <input 
                    required
                    name="email"
                    autoComplete="email"
                    type="email"
                    className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">{t('contact.form.message')}</label>
                <textarea 
                  required
                  rows={5}
                  placeholder="Décrivez votre projet..."
                  className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                ></textarea>
              </div>
              <button 
                disabled={sent}
                className={`w-full py-5 rounded-2xl font-black flex items-center justify-center gap-3 transition-all ${
                  sent ? 'bg-emerald-100 text-emerald-600' : 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-xl shadow-emerald-200 hover:-translate-y-1'
                }`}
              >
                {sent ? (
                  <>{t('contact.form.sent')} <CheckCircle2 size={20} /></>
                ) : (
                  <>{t('contact.form.submit')} <Send size={20} /></>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      <section className="space-y-12">
        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest">
            <MapIcon size={14} /> Géographie du Voyage
          </div>
          <h2 className="text-4xl font-black text-slate-900">Les 3 Régions sur la Carte</h2>
          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={() => setCurrentMapView('global')} className={`px-5 py-3 rounded-2xl text-xs font-black flex items-center gap-2 transition-all ${currentMapView === 'global' ? 'bg-slate-900 text-white shadow-xl' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}><Globe size={16} /> Vue Globale</button>
            <button onClick={() => setCurrentMapView('ziguinchor')} className={`px-5 py-3 rounded-2xl text-xs font-black flex items-center gap-2 transition-all ${currentMapView === 'ziguinchor' ? 'bg-emerald-600 text-white shadow-xl' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}><Target size={16} /> Ziguinchor (Basse)</button>
            <button onClick={() => setCurrentMapView('sedhiou')} className={`px-5 py-3 rounded-2xl text-xs font-black flex items-center gap-2 transition-all ${currentMapView === 'sedhiou' ? 'bg-emerald-600 text-white shadow-xl' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}><Target size={16} /> Sédhiou (Moyenne)</button>
            <button onClick={() => setCurrentMapView('kolda')} className={`px-5 py-3 rounded-2xl text-xs font-black flex items-center gap-2 transition-all ${currentMapView === 'kolda' ? 'bg-emerald-600 text-white shadow-xl' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}><Target size={16} /> Kolda (Haute)</button>
          </div>
        </div>
        
        <div className="w-full h-[650px] rounded-[3.5rem] overflow-hidden shadow-2xl border-8 border-white relative group">
          <iframe src={mapViews[currentMapView]} width="100%" height="100%" style={{ border: 0 }} allowFullScreen={true} loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Carte Interactive Casamance Tour"></iframe>
        </div>
      </section>

      <section className="space-y-12 pb-12">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-slate-900 text-emerald-400 rounded-3xl flex items-center justify-center mx-auto mb-4 rotate-3">
            <HelpCircle size={32} />
          </div>
          <h2 className="text-3xl font-black text-slate-900">{t('contact.faq.title')}</h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-all">
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full px-8 py-6 flex items-center justify-between text-left group">
                <span className="font-black text-slate-900 group-hover:text-emerald-600 transition-colors">{faq.q}</span>
                <ChevronDown className={`text-slate-400 transition-transform duration-500 ${openFaq === i ? 'rotate-180 text-emerald-600' : ''}`} size={20} />
              </button>
              <div className={`px-8 overflow-hidden transition-all duration-500 ${openFaq === i ? 'max-h-64 pb-8 opacity-100' : 'max-h-0 opacity-0'}`}>
                <p className="text-slate-600 leading-relaxed font-medium">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ContactPage;