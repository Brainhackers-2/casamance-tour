import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, User, Compass, LogIn, UserPlus, AlertCircle, CheckCircle2, Loader2, Key, ShieldCheck, Calendar, MapPin } from 'lucide-react';
import { User as UserType } from '../types';
import { supabase, mapSupabaseUser } from '../supabase';

interface LoginPageProps {
  onLogin: (userData: UserType) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isResetMode, setIsResetMode] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Nouveaux champs pour l'inscription
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [birthPlace, setBirthPlace] = useState('');

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isAdminEmail, setIsAdminEmail] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();

  const ADMIN_EMAIL = 'admin@casamancetour.sn';

  useEffect(() => {
    setIsAdminEmail(email.trim().toLowerCase() === ADMIN_EMAIL);
  }, [email]);

  const from = (location.state as any)?.from?.pathname || "/";

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setIsLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
        redirectTo: window.location.origin + '/login',
      });

      if (error) throw error;
      setSuccess("Un lien de réinitialisation a été envoyé à votre adresse email.");
      setIsResetMode(false);
    } catch (err: any) {
      setError(err.message || "Impossible d'envoyer le lien de réinitialisation.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setIsLoading(true);

    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    if (cleanPassword.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères.");
      setIsLoading(false);
      return;
    }

    try {
      if (isLogin) {
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password: cleanPassword,
        });

        if (signInError) {
          if (signInError.message.includes("Email not confirmed")) {
            setError("Votre e-mail n'est pas encore confirmé.");
          } else if (signInError.message.includes("Invalid login credentials")) {
            setError("Email ou mot de passe incorrect.");
          } else {
            setError(signInError.message);
          }
          setIsLoading(false);
          return;
        }

        if (data.user) {
          const mappedUser = mapSupabaseUser(data.user);
          onLogin(mappedUser);
          navigate(mappedUser.role === 'admin' ? '/admin' : from, { replace: true });
        }
      } else {
        // Inscription avec métadonnées enrichies
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: cleanEmail,
          password: cleanPassword,
          options: {
            data: {
              full_name: `${firstName} ${lastName}`,
              first_name: firstName,
              last_name: lastName,
              birth_date: birthDate,
              birth_place: birthPlace,
            },
          },
        });

        if (signUpError) {
          setError(signUpError.message);
          setIsLoading(false);
          return;
        }

        if (data.user) {
          setSuccess(cleanEmail === ADMIN_EMAIL 
            ? "Compte Administrateur configuré ! Connectez-vous maintenant."
            : "Compte créé avec succès ! Connectez-vous pour commencer l'aventure."
          );
          setIsLogin(true);
          // Reset fields
          setFirstName('');
          setLastName('');
          setBirthDate('');
          setBirthPlace('');
        }
      }
    } catch (err: any) {
      setError("Une erreur inattendue est survenue.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-4 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="max-w-6xl w-full flex flex-col md:flex-row bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100 relative z-10">
        <div className="md:w-5/12 relative hidden md:block">
          <img 
            src="https://Teranga-decouvertes.com/wp-content/uploads/2024/06/The-Island-of-Carabane.webp" 
            className="w-full h-full object-cover"
            alt="Casamance"
          />
          <div className="absolute inset-0 bg-emerald-900/40 backdrop-blur-[2px]"></div>
          <div className="absolute inset-0 p-12 flex flex-col justify-between text-white">
            <div className="flex items-center gap-2">
              <Compass size={32} />
              <span className="text-xl font-black uppercase tracking-widest text-white">CasamanceTour</span>
            </div>
            <div className="space-y-4">
              <h2 className="text-4xl font-black leading-tight text-white">Découvrez l'âme du Sénégal.</h2>
              <p className="text-emerald-50/80 font-medium">Rejoignez notre communauté de voyageurs passionnés.</p>
            </div>
            
            {/* L'affichage de l'email administrateur a été retiré pour plus de sécurité et de clarté */}
          </div>
        </div>

        <div className="md:w-7/12 p-8 md:p-14 space-y-8 overflow-y-auto max-h-[90vh]">
          <div className="space-y-2">
            <h1 className="text-3xl font-black text-slate-900">
              {isResetMode ? 'Réinitialisation' : isLogin ? 'Bon retour !' : 'Rejoindre l\'aventure'}
            </h1>
            <p className="text-slate-500 font-medium">
              {isResetMode ? 'Entrez votre email pour réinitialiser.' : isLogin ? 'Connectez-vous pour continuer votre exploration.' : 'Remplissez vos informations pour créer votre profil.'}
            </p>
          </div>

          {(error || success) && (
            <div className={`p-4 border rounded-2xl flex flex-col gap-2 animate-in fade-in slide-in-from-top-2 ${error ? 'bg-red-50 border-red-100 text-red-600' : 'bg-emerald-50 border-emerald-100 text-emerald-600'}`}>
              <div className="flex items-start gap-3">
                {error ? <AlertCircle className="mt-0.5 flex-shrink-0" size={18} /> : <CheckCircle2 className="mt-0.5 flex-shrink-0" size={18} />}
                <p className="text-sm font-bold">{error || success}</p>
              </div>
            </div>
          )}

          {isResetMode ? (
            <form onSubmit={handleResetPassword} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Adresse Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <input required name="email" autoComplete="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="votre@email.com" className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all" />
                </div>
              </div>
              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full py-5 bg-emerald-600 text-white rounded-2xl font-black shadow-xl hover:bg-emerald-500 transition-all flex items-center justify-center gap-3 disabled:opacity-70"
              >
                {isLoading ? <Loader2 size={24} className="animate-spin" /> : 'Envoyer le lien'}
              </button>
              <button type="button" onClick={() => setIsResetMode(false)} className="w-full text-center text-sm font-bold text-slate-400 hover:text-slate-600">
                Retour à la connexion
              </button>
            </form>
          ) : (
            <form onSubmit={handleAuth} className="space-y-6" noValidate>
              {!isLogin && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Prénom</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                      <input required type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Moussa" className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Nom</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                      <input required type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Diop" className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Date de naissance</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                      <input required type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Lieu de naissance</label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                      <input required type="text" value={birthPlace} onChange={(e) => setBirthPlace(e.target.value)} placeholder="Ziguinchor" className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all" />
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Adresse Email</label>
                <div className="relative">
                  <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${isAdminEmail ? 'text-emerald-500' : 'text-slate-300'}`} size={18} />
                  <input required name="email" autoComplete="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="votre@email.com" className={`w-full pl-12 pr-4 py-4 bg-slate-50 border rounded-2xl focus:ring-2 focus:outline-none transition-all ${isAdminEmail ? 'border-emerald-500 ring-2 ring-emerald-100' : 'border-slate-200 focus:ring-emerald-500'}`} />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Mot de passe</label>
                  {isLogin && (
                    <button type="button" onClick={() => setIsResetMode(true)} className="text-[10px] font-bold text-emerald-600 hover:underline">
                      Mot de passe oublié ?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all" />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className={`w-full py-5 text-white rounded-2xl font-black shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-3 group disabled:opacity-70 disabled:hover:translate-y-0 ${isAdminEmail ? 'bg-emerald-700 shadow-emerald-200' : 'bg-emerald-600 shadow-emerald-200'}`}
              >
                {isLoading ? (
                  <Loader2 size={24} className="animate-spin" />
                ) : isLogin ? (
                  <>Se connecter <LogIn size={20} className="group-hover:translate-x-1 transition-transform" /></>
                ) : (
                  <>S'inscrire <UserPlus size={20} className="group-hover:translate-x-1 transition-transform" /></>
                )}
              </button>
            </form>
          )}

          <div className="pt-8 border-t border-slate-100 text-center">
            {!isResetMode && (
              <button onClick={() => { setIsLogin(!isLogin); setError(null); setSuccess(null); }} className="text-sm font-bold text-slate-500 hover:text-emerald-600 transition-colors">
                {isLogin ? "Nouveau ici ? Créer un compte" : "Déjà un compte ? Connectez-vous ici"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;