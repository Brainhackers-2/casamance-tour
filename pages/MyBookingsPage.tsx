
import React, { useState, useEffect } from 'react';
import { supabase } from '../supabase';
import { Booking } from '../types';
import { 
  Calendar, MapPin, Clock, CheckCircle, XCircle, 
  Loader2, Inbox, ArrowRight, Filter, Search, Tag, Info, AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';

const MyBookingsPage: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'en_attente' | 'confirme' | 'annule'>('all');

  useEffect(() => {
    fetchMyBookings();
  }, []);

  const fetchMyBookings = async () => {
    setIsLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('bookings')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;

      if (data) {
        setBookings(data.map((b: any) => ({
          id: b.id,
          name: b.name,
          email: b.email,
          date: b.booking_date,
          type: b.type,
          region: b.region,
          message: b.message,
          status: b.status || 'en_attente',
          refusalReason: b.refusal_reason,
          createdAt: b.created_at
        })));
      }
    } catch (err) {
      console.error('Erreur chargement réservations:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredBookings = filter === 'all' 
    ? bookings 
    : bookings.filter(b => b.status === filter);

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'confirme': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'annule': return 'bg-rose-50 text-rose-600 border-rose-100';
      default: return 'bg-amber-50 text-amber-600 border-amber-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirme': return <CheckCircle size={14} />;
      case 'annule': return <XCircle size={14} />;
      default: return <Clock size={14} />;
    }
  };

  if (isLoading) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="animate-spin text-emerald-600" size={48} />
        <p className="text-slate-500 font-bold">Chargement de votre carnet de voyage...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-8 bg-white p-8 rounded-[3rem] shadow-xl border border-slate-100">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-emerald-600 text-white rounded-3xl flex items-center justify-center shadow-lg">
            <Inbox size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900">Mes Réservations</h1>
            <p className="text-slate-500 font-medium">Suivez l'état de vos demandes en temps réel.</p>
          </div>
        </div>
        
        <div className="flex bg-slate-100 p-1.5 rounded-2xl gap-1">
          {[
            { id: 'all', label: 'Toutes' },
            { id: 'en_attente', label: 'En attente' },
            { id: 'confirme', label: 'Confirmées' },
            { id: 'annule', label: 'Annulées' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as any)}
              className={`px-6 py-2.5 rounded-xl text-xs font-black transition-all ${
                filter === tab.id 
                ? 'bg-white text-emerald-600 shadow-sm' 
                : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {filteredBookings.length === 0 ? (
        <div className="bg-white rounded-[3rem] p-20 text-center space-y-8 border border-slate-100 shadow-sm">
          <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-300">
            <Search size={48} />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-black text-slate-900 italic">Aucune réservation trouvée</h2>
            <p className="text-slate-500 max-w-md mx-auto">Vous n'avez pas encore planifié d'activités ou d'hébergements pour votre séjour.</p>
          </div>
          <Link to="/discovery" className="inline-flex items-center gap-3 px-8 py-4 bg-emerald-600 text-white rounded-full font-black hover:bg-emerald-500 transition-all shadow-xl shadow-emerald-100">
            Commencer l'exploration <ArrowRight size={20} />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBookings.map((booking) => (
            <div key={booking.id} className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col group">
              <div className="p-8 space-y-6 flex-grow">
                <div className="flex justify-between items-start">
                  <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 border ${getStatusStyle(booking.status)}`}>
                    {getStatusIcon(booking.status)}
                    {booking.status === 'en_attente' ? 'En examen' : booking.status === 'annule' ? 'Annulée' : 'Confirmée'}
                  </div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1 rounded-lg">
                    Réf: #{booking.id.slice(0, 5)}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest flex items-center gap-1">
                      <Tag size={10} /> {booking.type}
                    </p>
                    <h3 className="text-2xl font-black text-slate-900 leading-tight group-hover:text-emerald-600 transition-colors">
                      {booking.message?.split(':')[1]?.split('.')[0] || booking.type}
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-50">
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Région</p>
                      <p className="text-sm font-black text-slate-700 flex items-center gap-1">
                        <MapPin size={14} className="text-emerald-500" /> {booking.region}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Date</p>
                      <p className="text-sm font-black text-slate-700 flex items-center gap-1">
                        <Calendar size={14} className="text-emerald-500" /> {new Date(booking.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Status Conditional Sections */}
              {booking.status === 'confirme' && (
                <div className="px-8 py-5 bg-emerald-600 text-white flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Info size={16} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Dossier Validé</span>
                  </div>
                  <button className="text-[10px] font-black uppercase underline tracking-widest">Voir Bon de séjour</button>
                </div>
              )}
              
              {booking.status === 'annule' && (
                <div className="px-8 py-6 bg-rose-50 border-t border-rose-100 space-y-3">
                  <div className="flex items-center gap-2 text-rose-600">
                    <AlertCircle size={16} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Motif du refus</span>
                  </div>
                  <p className="text-xs font-medium text-rose-800 leading-relaxed italic">
                    "{booking.refusalReason || "Aucun motif spécifié par l'administrateur."}"
                  </p>
                </div>
              )}
              
              {booking.status === 'en_attente' && (
                <div className="px-8 py-5 bg-slate-900 text-white flex items-center gap-3">
                  <Clock size={16} className="text-amber-400 animate-pulse" />
                  <p className="text-[10px] font-black uppercase tracking-widest leading-relaxed">
                    Un agent traite votre demande
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Info Banner */}
      <div className="bg-indigo-50 border-2 border-indigo-100 p-8 rounded-[3rem] flex flex-col md:flex-row items-center gap-8">
        <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-indigo-600 shadow-sm shrink-0">
          <Info size={32} />
        </div>
        <div className="space-y-1 text-center md:text-left">
          <h4 className="text-lg font-black text-indigo-900">Besoin de modifier une réservation ?</h4>
          <p className="text-sm text-indigo-700/80 font-medium">Pour toute modification ou annulation, veuillez contacter notre support direct via le bouton de chat en bas à droite de votre écran.</p>
        </div>
      </div>
    </div>
  );
};

export default MyBookingsPage;
