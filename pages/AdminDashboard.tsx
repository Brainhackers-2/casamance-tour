import React, { useState, useEffect } from 'react';
import { 
  Users, Calendar, CheckCircle, Clock, XCircle, 
  Trash2, Filter, Search, LayoutDashboard,
  TrendingUp, Activity, Image as ImageIcon, ExternalLink, RefreshCw, Copy, Loader2, AlertCircle, Database, Terminal, UserPlus, Shield, Info, ArrowRight, Check, MapPin, PieChart, BarChart3, Layers, Settings, Upload, Video, Globe, X, MessageSquare, User as UserIcon
} from 'lucide-react';
import { Booking, User as UserType } from '../types';
import { 
  LOCATIONS, ACTIVITIES, DISHES, ACCOMMODATIONS, 
  DRINKS, GUIDES, HERO_SLIDES, GALLERY_ITEMS, TESTIMONIALS, DISCOVERY_REGIONS
} from '../data';
import { supabase } from '../supabase';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'bookings' | 'media' | 'users' | 'config'>('bookings');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [profiles, setProfiles] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);
  const [dbError, setDbError] = useState<string | null>(null);
  
  // Refusal Modal State
  const [showRefusalModal, setShowRefusalModal] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);
  const [refusalReason, setRefusalReason] = useState('');
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  // Site Config States
  const [siteConfigs, setSiteConfigs] = useState<any>({
    hero_video: '',
    video_basse: '',
    video_moyenne: '',
    video_haute: ''
  });
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  const mediaLibrary = [
    ...HERO_SLIDES.map(s => ({ url: s.image, name: s.title, category: 'Accueil' })),
    ...DISCOVERY_REGIONS.flatMap(dr => dr.mainImages.map((img, i) => ({ url: img, name: `${dr.title} ${i + 1}`, category: 'Régions' }))),
    ...LOCATIONS.map(l => ({ url: l.image, name: l.name, category: 'Destinations' })),
    ...ACTIVITIES.map(a => ({ url: a.image, name: a.name, category: 'Activités' })),
    ...DISHES.map(d => ({ url: d.image, name: d.name, category: 'Gastronomie' })),
    ...DRINKS.map(dr => ({ url: dr.image, name: dr.name, category: 'Boissons' })),
    ...ACCOMMODATIONS.map(acc => ({ url: acc.image, name: acc.name, category: 'Hébergements' })),
    ...GUIDES.map(g => ({ url: g.image, name: g.name, category: 'Guides' })),
    ...GALLERY_ITEMS.map(gi => ({ url: gi.img, name: gi.title, category: 'Galerie' }))
  ].filter((item, index, self) => index === self.findIndex((t) => t.url === item.url));

  useEffect(() => {
    fetchData();
    fetchConfigs();
  }, []);

  const fetchConfigs = async () => {
    const { data, error } = await supabase.from('site_configs').select('*');
    if (data) {
      const configObj = data.reduce((acc: any, curr: any) => {
        acc[curr.key] = curr.value;
        return acc;
      }, {});
      setSiteConfigs(configObj);
    }
  };

  const fetchData = async () => {
    setIsRefreshing(true);
    setDbError(null);
    try {
      const { data: bData, error: bError } = await supabase
        .from('bookings')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (bError) {
        setDbError("Configuration requise.");
      } else if (bData) {
        setBookings(bData.map((b: any) => ({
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

      const { data: pData } = await supabase.from('profiles').select('*').order('updated_at', { ascending: false });
      if (pData) setProfiles(pData);

    } catch (err: any) {
      setDbError(err.message);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, key: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingField(key);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${key}_${Math.random()}.${fileExt}`;
      const filePath = `site_videos/${fileName}`;

      const { data, error: uploadError } = await supabase.storage
        .from('site_assets')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('site_assets')
        .getPublicUrl(filePath);

      const { error: upsertError } = await supabase
        .from('site_configs')
        .upsert({ key, value: publicUrl }, { onConflict: 'key' });

      if (upsertError) throw upsertError;

      setSiteConfigs((prev: any) => ({ ...prev, [key]: publicUrl }));
      alert("Vidéo mise à jour avec succès !");
    } catch (err: any) {
      console.error(err);
      alert("Erreur lors du téléversement : " + err.message);
    } finally {
      setUploadingField(null);
    }
  };

  const updateStatus = async (id: string, newStatus: Booking['status'], reason: string = '') => {
    setIsUpdatingStatus(true);
    const updateData: any = { status: newStatus };
    if (newStatus === 'annule') {
      updateData.refusal_reason = reason;
    } else {
      updateData.refusal_reason = null;
    }

    const { error } = await supabase.from('bookings').update(updateData).eq('id', id);
    
    if (!error) {
      setBookings(prev => prev.map(b => b.id === id ? { ...b, status: newStatus, refusalReason: reason || undefined } : b));
      setShowRefusalModal(false);
      setRefusalReason('');
      setSelectedBookingId(null);
    }
    setIsUpdatingStatus(false);
  };

  const handleOpenRefusalModal = (id: string) => {
    setSelectedBookingId(id);
    setRefusalReason('');
    setShowRefusalModal(true);
  };

  const deleteBooking = async (id: string) => {
    if (window.confirm('Voulez-vous vraiment supprimer ce dossier ?')) {
      const { error } = await supabase.from('bookings').delete().eq('id', id);
      if (!error) setBookings(prev => prev.filter(b => b.id !== id));
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopyFeedback(text);
    setTimeout(() => setCopyFeedback(null), 2000);
  };

  const filteredBookings = bookings.filter(b => {
    const matchesStatus = filterStatus === 'all' || b.status === filterStatus;
    const matchesSearch = b.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          b.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const confirmedCount = bookings.filter(b => b.status === 'confirme').length;
  const pendingCount = bookings.filter(b => b.status === 'en_attente').length;
  const conversionRate = bookings.length > 0 ? Math.round((confirmedCount / bookings.length) * 100) : 0;

  const sqlSetupCode = `-- SCRIPT DE CONFIGURATION COMPLET (AVEC MOTIF DE REFUS)
CREATE TABLE IF NOT EXISTS public.site_configs (
  key text PRIMARY KEY,
  value text NOT NULL,
  updated_at timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.bookings (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at timestamp with time zone DEFAULT now(),
  name text NOT NULL,
  email text NOT NULL,
  booking_date date NOT NULL,
  type text NOT NULL,
  region text NOT NULL,
  message text,
  status text DEFAULT 'en_attente',
  refusal_reason text,
  user_id uuid REFERENCES auth.users(id)
);

CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL PRIMARY KEY,
  full_name text,
  avatar_url text,
  role text DEFAULT 'user',
  updated_at timestamp with time zone DEFAULT now()
);

ALTER TABLE public.site_configs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admin_Full_Access" ON public.site_configs FOR ALL USING (auth.jwt() ->> 'email' = 'admin@casamancetour.sn');
CREATE POLICY "Public_Read_Config" ON public.site_configs FOR SELECT USING (true);
`;

  if (isLoading && !isRefreshing) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-slate-50 gap-6">
        <Loader2 className="animate-spin text-indigo-600" size={64} />
        <p className="text-xl font-black">Accès au Panel d'Administration...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-center gap-8 bg-white p-8 rounded-[3rem] shadow-xl border border-slate-100">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-indigo-600 text-white rounded-3xl flex items-center justify-center shadow-lg">
            <LayoutDashboard size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900">Casamance Tour Admin</h1>
            <p className="text-slate-500 font-medium">Gestion des réservations, médias et configurations.</p>
          </div>
        </div>
        <button 
          onClick={fetchData} 
          disabled={isRefreshing}
          className="flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-2xl text-sm font-black hover:bg-indigo-600 transition-all shadow-xl active:scale-95 disabled:opacity-50"
        >
          <RefreshCw size={18} className={isRefreshing ? "animate-spin" : ""} /> 
          Synchroniser
        </button>
      </div>

      {/* Tabs Menu */}
      <div className="flex overflow-x-auto gap-4 p-3 bg-slate-200/50 rounded-3xl no-scrollbar backdrop-blur-md sticky top-24 z-30">
        {[
          { id: 'overview', label: 'Rapports', icon: <PieChart size={18}/> },
          { id: 'bookings', label: 'Réservations', icon: <Calendar size={18}/>, count: pendingCount },
          { id: 'media', label: 'Médiathèque', icon: <ImageIcon size={18}/> },
          { id: 'users', label: 'Utilisateurs', icon: <Users size={18}/> },
          { id: 'config', label: 'Configuration Site', icon: <Settings size={18}/> },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-3 px-8 py-4 rounded-2xl text-sm font-black transition-all relative ${
              activeTab === tab.id 
              ? 'bg-white text-indigo-600 shadow-lg' 
              : 'text-slate-500 hover:text-indigo-600 hover:bg-white/50'
            }`}
          >
            {tab.icon}
            {tab.label}
            {tab.count !== undefined && tab.count > 0 && (
              <span className="ml-2 px-2 py-0.5 rounded-lg text-[10px] bg-indigo-600 text-white">
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="pb-24">
        {activeTab === 'config' && (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6">
            <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100 space-y-10">
              <div className="flex justify-between items-center border-b border-slate-100 pb-8">
                <div>
                  <h2 className="text-3xl font-black text-slate-900">Gestion Multimédia du Site</h2>
                  <p className="text-slate-500 font-medium">Téléversez vos propres fichiers vidéos pour remplacer les contenus par défaut.</p>
                </div>
                <div className="px-6 py-3 bg-indigo-50 text-indigo-600 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2">
                  <Video size={14} /> Vidéothèque & Storage
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  { key: 'hero_video', label: 'Vidéo Accueil (Hero)', icon: <Globe className="text-indigo-500" /> },
                  { key: 'video_basse', label: 'Vidéo Basse-Casamance', icon: <MapPin className="text-emerald-500" /> },
                  { key: 'video_moyenne', label: 'Vidéo Moyenne-Casamance', icon: <MapPin className="text-amber-500" /> },
                  { key: 'video_haute', label: 'Vidéo Haute-Casamance', icon: <MapPin className="text-rose-500" /> }
                ].map((item) => (
                  <div key={item.key} className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 space-y-6">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                          {item.icon}
                        </div>
                        <h4 className="font-black text-slate-900">{item.label}</h4>
                      </div>
                      {siteConfigs[item.key] && (
                        <div className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest">
                          Active
                        </div>
                      )}
                    </div>

                    <div className="aspect-video bg-slate-200 rounded-3xl overflow-hidden border-2 border-dashed border-slate-300 relative group">
                      {siteConfigs[item.key] ? (
                        <video src={siteConfigs[item.key]} muted loop autoPlay className="w-full h-full object-cover" />
                      ) : (
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 gap-2">
                          <Video size={32} />
                          <p className="text-xs font-bold uppercase tracking-widest">Par défaut</p>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <label className="cursor-pointer px-6 py-3 bg-white text-slate-900 rounded-xl font-black text-xs flex items-center gap-2 shadow-2xl hover:scale-105 transition-transform">
                          <Upload size={16} /> Remplacer la vidéo
                          <input 
                            type="file" 
                            accept="video/*" 
                            className="hidden" 
                            onChange={(e) => handleFileUpload(e, item.key)}
                            disabled={uploadingField === item.key}
                          />
                        </label>
                      </div>
                      {uploadingField === item.key && (
                        <div className="absolute inset-0 bg-indigo-600/90 backdrop-blur-sm flex flex-col items-center justify-center text-white gap-4 z-20">
                          <Loader2 size={40} className="animate-spin" />
                          <p className="font-black text-xs uppercase tracking-widest">Téléversement en cours...</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'overview' && (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm space-y-4">
                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center"><BarChart3 size={24}/></div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Taux de Confirmation</p>
                  <p className="text-4xl font-black text-slate-900">{conversionRate}%</p>
                </div>
              </div>
              <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm space-y-4">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center"><CheckCircle size={24}/></div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Dossiers Clôturés</p>
                  <p className="text-4xl font-black text-slate-900">{confirmedCount}</p>
                </div>
              </div>
              <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm space-y-4">
                <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center"><Clock size={24}/></div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">En Attente</p>
                  <p className="text-4xl font-black text-slate-900">{pendingCount}</p>
                </div>
              </div>
              <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm space-y-4">
                <div className="w-12 h-12 bg-slate-100 text-slate-600 rounded-2xl flex items-center justify-center"><Layers size={24}/></div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Ressources</p>
                  <p className="text-4xl font-black text-slate-900">{mediaLibrary.length}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6">
             {dbError && (
              <div className="bg-amber-50 border-2 border-amber-200 p-8 rounded-[2.5rem] space-y-6">
                <div className="flex items-center gap-4 text-amber-800">
                  <Database size={32} />
                  <div>
                    <h3 className="text-xl font-black">Initialisation Requise</h3>
                    <p className="text-sm font-medium">Configurez votre base de données pour voir les réservations.</p>
                  </div>
                </div>
                <div className="bg-slate-900 rounded-[2rem] p-6 relative group overflow-hidden">
                  <pre className="text-emerald-400 text-[9px] font-mono overflow-x-auto whitespace-pre leading-relaxed">
                    {sqlSetupCode}
                  </pre>
                  <button onClick={() => handleCopy(sqlSetupCode)} className="absolute bottom-6 right-6 px-4 py-3 bg-emerald-600 text-white text-[10px] font-black rounded-xl hover:bg-emerald-500 shadow-2xl flex items-center gap-2">
                    <Copy size={16} /> {copyFeedback === sqlSetupCode ? 'COPIÉ !' : 'COPIER SCRIPT'}
                  </button>
                </div>
              </div>
            )}

            <div className="bg-white rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden">
              <div className="p-10 border-b border-slate-100 bg-slate-50/30 flex flex-col md:flex-row justify-between items-center gap-8">
                <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3">
                  <Calendar className="text-indigo-600" /> Journal Opérationnel
                </h2>
                <div className="flex flex-wrap gap-4">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input type="text" placeholder="Rechercher..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-12 pr-6 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-medium w-64 outline-none transition-all" />
                  </div>
                  <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-6 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-black text-slate-600 outline-none">
                    <option value="all">Tous</option>
                    <option value="en_attente">En attente</option>
                    <option value="confirme">Confirmé</option>
                    <option value="annule">Annulé</option>
                  </select>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest border-b border-slate-100">
                      <th className="px-10 py-6">Client</th>
                      <th className="px-10 py-6">Prestation</th>
                      <th className="px-10 py-6">Statut</th>
                      <th className="px-10 py-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredBookings.map((booking) => (
                      <tr key={booking.id} className="group hover:bg-slate-50 transition-colors">
                        <td className="px-10 py-6">
                          <div>
                            <p className="font-black text-slate-900">{booking.name}</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase">{booking.email}</p>
                          </div>
                        </td>
                        <td className="px-10 py-6">
                          <div className="space-y-1">
                            <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-[9px] font-black uppercase tracking-wider">{booking.type}</span>
                            <div className="text-[10px] text-slate-400 font-bold">{new Date(booking.date).toLocaleDateString()} • {booking.region}</div>
                          </div>
                        </td>
                        <td className="px-10 py-6">
                          <div className="space-y-2">
                            <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center gap-2 w-fit border ${
                              booking.status === 'confirme' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                              booking.status === 'annule' ? 'bg-rose-50 text-rose-600 border-rose-100' : 'bg-amber-50 text-amber-600 border-amber-100'
                            }`}>
                              {booking.status.replace('_', ' ')}
                            </div>
                            {booking.status === 'annule' && booking.refusalReason && (
                              <p className="text-[10px] text-rose-400 font-medium italic truncate max-w-[200px]" title={booking.refusalReason}>
                                Motif : {booking.refusalReason}
                              </p>
                            )}
                          </div>
                        </td>
                        <td className="px-10 py-6 text-right">
                          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                             <button onClick={() => updateStatus(booking.id, 'confirme')} className="p-3 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-600 hover:text-white transition-all shadow-sm" title="Confirmer"><Check size={18} /></button>
                             <button onClick={() => handleOpenRefusalModal(booking.id)} className="p-3 bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-600 hover:text-white transition-all shadow-sm" title="Refuser avec motif"><XCircle size={18} /></button>
                             <button onClick={() => deleteBooking(booking.id)} className="p-3 bg-slate-100 text-slate-400 rounded-xl hover:bg-slate-900 hover:text-white transition-all shadow-sm"><Trash2 size={18} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6">
            <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100 space-y-10">
              <div className="flex justify-between items-center border-b border-slate-100 pb-8">
                <div>
                  <h2 className="text-3xl font-black text-slate-900">Membres Casamance Tour</h2>
                  <p className="text-slate-500 font-medium">Liste des voyageurs inscrits et du personnel administratif.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {profiles.map(u => (
                  <div key={u.id} className="p-8 bg-slate-50 rounded-[2.5rem] flex items-center gap-6 border border-slate-100 hover:border-indigo-200 hover:bg-white transition-all shadow-sm hover:shadow-xl group">
                    <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-lg border border-slate-100 group-hover:rotate-3 transition-transform text-indigo-600">
                      <UserIcon size={32} />
                    </div>
                    <div>
                      <p className="font-black text-slate-900 text-lg leading-tight uppercase tracking-tight">{u.full_name}</p>
                      <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-md tracking-widest w-fit mt-2 inline-block ${u.role === 'admin' ? 'bg-indigo-600 text-white' : 'bg-emerald-100 text-emerald-700'}`}>
                        {u.role}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'media' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6">
            <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100 space-y-10">
              <div className="flex justify-between items-center border-b border-slate-100 pb-8">
                <div>
                  <h2 className="text-3xl font-black text-slate-900">Médiathèque Centralisée</h2>
                  <p className="text-slate-500 font-medium">Répertoire complet des visuels utilisés sur la plateforme.</p>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {mediaLibrary.map((item, i) => (
                  <div key={i} className="group space-y-3">
                    <div className="aspect-square rounded-[2rem] overflow-hidden bg-slate-50 border border-slate-100 relative shadow-sm hover:shadow-2xl transition-all">
                      <img src={item.url} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <button onClick={() => handleCopy(item.url)} className="p-2.5 bg-white rounded-xl text-slate-900 hover:text-emerald-600 shadow-2xl transition-all hover:scale-110">
                          <Copy size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Refusal Modal */}
      {showRefusalModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-[2.5rem] shadow-2xl max-w-md w-full p-10 space-y-8 animate-in zoom-in duration-300 relative border border-slate-100">
            <button 
              onClick={() => setShowRefusalModal(false)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-900 transition-colors"
            >
              <X size={24} />
            </button>

            <div className="space-y-4">
              <div className="w-16 h-16 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center shadow-sm">
                <AlertCircle size={32} />
              </div>
              <h3 className="text-2xl font-black text-slate-900">Motif du refus</h3>
              <p className="text-slate-500 text-sm font-medium leading-relaxed">
                Veuillez expliquer au client pourquoi sa réservation ne peut être confirmée. Ce message sera visible sur son tableau de bord.
              </p>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <MessageSquare className="absolute left-4 top-4 text-slate-300" size={18} />
                <textarea 
                  required
                  rows={4}
                  value={refusalReason}
                  onChange={(e) => setRefusalReason(e.target.value)}
                  placeholder="Ex: Le guide sélectionné est déjà réservé pour cette période..."
                  className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500 outline-none transition-all resize-none text-sm font-medium"
                />
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setShowRefusalModal(false)}
                className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-xl font-black text-xs hover:bg-slate-200 transition-all"
              >
                Annuler
              </button>
              <button 
                disabled={!refusalReason.trim() || isUpdatingStatus}
                onClick={() => selectedBookingId && updateStatus(selectedBookingId, 'annule', refusalReason)}
                className="flex-1 py-4 bg-rose-600 text-white rounded-xl font-black text-xs hover:bg-rose-500 transition-all shadow-xl shadow-rose-200 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isUpdatingStatus ? <Loader2 size={16} className="animate-spin" /> : 'Refuser le dossier'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
