import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { REGIONS } from '../data';
import { Calendar, User, Mail, Send, CheckCircle2, AlertTriangle, X, Info, Loader2, Award, ShieldCheck, Sparkles } from 'lucide-react';
import { useTranslation } from '../LanguageContext';
import { supabase } from '../supabase';

const BookingPage: React.FC = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  
  const [submitted, setSubmitted] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Extract guide info from URL
  const guideName = searchParams.get('guideName');
  const guideImage = searchParams.get('guideImage');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    type: 'Activité',
    region: 'Basse-Casamance',
    message: ''
  });

  useEffect(() => {
    const typeParam = searchParams.get('type');
    const regionParam = searchParams.get('region');
    const itemParam = searchParams.get('item');

    let defaultMsg = itemParam ? `Je souhaite réserver : ${itemParam}. ` : '';
    if (guideName) {
      defaultMsg += `Accompagnateur souhaité : ${guideName}.`;
    }

    setFormData(prev => ({
      ...prev,
      type: (typeParam as any) || prev.type,
      region: (regionParam as any) || prev.region,
      message: defaultMsg || prev.message
    }));
  }, [location.search, guideName]);

  const handleOpenConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirm(true);
  };

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      const { error } = await supabase
        .from('bookings')
        .insert([{
          name: formData.name,
          email: formData.email,
          booking_date: formData.date,
          type: formData.type,
          region: formData.region,
          message: formData.message,
          user_id: user?.id || null
        }]);

      if (error) throw error;

      setShowConfirm(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      console.error('Erreur réservation:', err);
      alert('Une erreur est survenue lors de la réservation.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const bookingTypes = ['Guide', 'Activité', 'Hébergement', 'Gastronomie', 'Découverte'];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col lg:flex-row gap-12 relative">
      <div className="lg:w-1/2 space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl font-extrabold text-slate-900">{t('booking.title')}</h1>
          <p className="text-slate-600 leading-relaxed text-lg">
            {t('booking.subtitle')}
          </p>
        </div>

        {/* Selected Guide Card (New Feature) */}
        {guideImage && guideName && (
          <div className="p-10 bg-white rounded-[3rem] shadow-xl border-4 border-emerald-50 relative overflow-hidden group animate-in slide-in-from-left duration-700">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-[4rem] flex items-center justify-center -translate-y-4 translate-x-4">
              <Award className="text-emerald-500" size={40} />
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-8 relative z-10">
              <div className="relative">
                <img src={guideImage} alt={guideName} className="w-32 h-32 rounded-3xl object-cover border-4 border-white shadow-2xl group-hover:rotate-3 transition-transform" />
                <div className="absolute -bottom-2 -right-2 bg-emerald-600 text-white p-1.5 rounded-xl shadow-lg border-2 border-white">
                  <ShieldCheck size={16} />
                </div>
              </div>
              <div className="space-y-3 text-center sm:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest">
                  <Sparkles size={12} /> Votre accompagnateur
                </div>
                <h3 className="text-3xl font-black text-slate-900 tracking-tight">{guideName}</h3>
                <p className="text-slate-500 text-sm font-medium italic">"Expert local certifié par Casamance Tour"</p>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-slate-50 flex items-center justify-between">
              <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Statut : Assigné au dossier</span>
              <button className="text-emerald-600 font-bold text-xs hover:underline flex items-center gap-1">Détails expert <Info size={14}/></button>
            </div>
          </div>
        )}

        {!guideImage && searchParams.get('item') && (
          <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-start gap-3 animate-in fade-in slide-in-from-left duration-500">
            <div className="mt-1 flex-shrink-0">
              <Info className="text-emerald-600" size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-emerald-900">Option sélectionnée</p>
              <p className="text-sm text-emerald-700">Vous réservez actuellement : <span className="font-bold underline">{searchParams.get('item')}</span></p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 space-y-2">
            <h4 className="font-bold text-emerald-700">Expérience Authentique</h4>
            <p className="text-xs text-slate-500">Immergez-vous dans les traditions et la gastronomie de la région.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 space-y-2">
            <h4 className="font-bold text-emerald-700">Accompagnement Local</h4>
            <p className="text-xs text-slate-500">Des guides passionnés pour découvrir les secrets de la Casamance.</p>
          </div>
        </div>

        <div className="p-8 bg-emerald-900 rounded-3xl text-white relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <h3 className="text-xl font-bold">Besoin d'aide ?</h3>
            <p className="text-emerald-100/80 text-sm">Appelez notre bureau d'accueil au Sénégal :</p>
            <p className="text-2xl font-bold">+221 33 991 XX XX</p>
          </div>
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-emerald-500/20 rounded-full blur-3xl"></div>
        </div>
      </div>

      <div className="lg:w-1/2">
        <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-xl border border-slate-100 relative overflow-hidden">
          {submitted ? (
            <div className="py-20 text-center space-y-6 animate-in fade-in zoom-in duration-500">
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 size={48} />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-slate-900">Demande Envoyée !</h2>
                <p className="text-slate-500">Merci {formData.name}, l'administrateur de Casamance Tour va examiner votre demande.</p>
              </div>
              <button onClick={() => setSubmitted(false)} className="px-6 py-2 text-emerald-600 font-bold hover:underline">Effectuer une autre réservation</button>
            </div>
          ) : (
            <form onSubmit={handleOpenConfirm} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{t('booking.form.name')}</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input required type="text" placeholder="Jean Dupont" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{t('booking.form.email')}</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input required name="email" autoComplete="email" type="email" placeholder="jean@exemple.com" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{t('booking.form.date')}</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input required type="date" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{t('booking.form.region')}</label>
                  <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all" value={formData.region} onChange={e => setFormData({...formData, region: e.target.value as any})}>
                    {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{t('booking.form.type')}</label>
                <div className="flex flex-wrap gap-3">
                  {bookingTypes.map(t => (
                    <button key={t} type="button" onClick={() => setFormData({...formData, type: t as any})} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${formData.type === t ? 'bg-emerald-600 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{t('booking.form.message')}</label>
                <textarea rows={4} placeholder="Dites-nous en plus..." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}></textarea>
              </div>

              <button type="submit" className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5 active:translate-y-0">
                <Send size={18} /> {t('booking.form.submit')}
              </button>
            </form>
          )}
        </div>
      </div>

      {showConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 space-y-6 animate-in zoom-in duration-300 relative">
            <div className="flex items-center gap-4 text-emerald-600">
              <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center">
                <AlertTriangle size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Confirmer la demande ?</h3>
            </div>
            
            <div className="space-y-3">
              <p className="text-slate-600 text-sm">Votre demande sera enregistrée dans la base de données sécurisée de Casamance Tour.</p>
              <div className="p-4 bg-slate-50 rounded-xl text-xs space-y-1">
                <p><span className="font-bold text-slate-500">Nom :</span> {formData.name}</p>
                <p><span className="font-bold text-slate-500">Type :</span> {formData.type}</p>
                <p><span className="font-bold text-slate-500">Date :</span> {formData.date}</p>
                {guideName && <p><span className="font-bold text-slate-500">Guide :</span> {guideName}</p>}
              </div>
            </div>

            <div className="flex gap-4">
              <button disabled={isSubmitting} onClick={() => setShowConfirm(false)} className="flex-1 py-3 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-colors">Annuler</button>
              <button disabled={isSubmitting} onClick={handleFinalSubmit} className="flex-1 py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-500 transition-colors shadow-lg shadow-emerald-200 flex items-center justify-center gap-2">
                {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : 'Confirmer'}
              </button>
            </div>
            
            <button onClick={() => setShowConfirm(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"><X size={20} /></button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingPage;