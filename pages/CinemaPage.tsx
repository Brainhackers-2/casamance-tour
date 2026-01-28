
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { useTranslation } from '../LanguageContext';
import { Film, Sparkles, Loader2, Play, CreditCard, ExternalLink, Info, AlertCircle, RefreshCcw, Monitor } from 'lucide-react';

const CinemaPage: React.FC = () => {
  const { t } = useTranslation();
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [hasApiKey, setHasApiKey] = useState(false);

  useEffect(() => {
    const checkKey = async () => {
      // @ts-ignore
      const hasKey = await window.aistudio.hasSelectedApiKey();
      setHasApiKey(hasKey);
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    // @ts-ignore
    await window.aistudio.openSelectKey();
    setHasApiKey(true);
  };

  const generateVideo = async () => {
    if (!prompt.trim() || isGenerating) return;

    setIsGenerating(true);
    setVideoUrl(null);
    setStatusMessage("Initialisation du tournage numérique...");

    try {
      // Utilisation d'une instance fraîche pour garantir la prise en compte de la clé sélectionnée
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt + " in Casamance region, Senegal, cinematic 4k travel footage, high quality, vibrant colors, slow motion",
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '16:9'
        }
      });

      let pollCount = 0;
      while (!operation.done) {
        pollCount++;
        if (pollCount === 2) setStatusMessage("L'IA compose les images de la Casamance...");
        if (pollCount === 5) setStatusMessage("Finalisation du rendu cinématique...");
        
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        // IMPORTANT : On passe l'URL directement à l'iframe avec la clé API
        // Cela évite le fetch manuel et les erreurs NetworkError/CORS
        const finalUrl = `${downloadLink}&key=${process.env.API_KEY}`;
        setVideoUrl(finalUrl);
      }
    } catch (error: any) {
      console.error('Video Generation Error:', error);
      if (error.message?.includes("Requested entity was not found")) {
        // @ts-ignore
        await window.aistudio.openSelectKey();
      } else {
        setStatusMessage("Désolé, la production a rencontré un obstacle technique.");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const presets = [
    "Pirogues colorées sur le fleuve Casamance au crépuscule",
    "Survol des mangroves verdoyantes de Carabane",
    "Danse des masques Kumpo dans un village traditionnel",
    "Vagues turquoises sur le sable blanc du Cap Skirring"
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white py-20 px-4">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-black uppercase tracking-widest border border-emerald-500/20">
            <Film size={14} /> Studio Cinéma IA
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight">Visionnez la Casamance</h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-medium">
            Générez des séquences cinématiques uniques de votre voyage de rêve grâce à l'IA Veo 3.1.
          </p>
        </div>

        {/* Action Panel */}
        <div className="bg-white/5 border border-white/10 rounded-[3rem] p-8 md:p-12 shadow-2xl backdrop-blur-xl space-y-10">
          {!hasApiKey ? (
            <div className="flex flex-col items-center text-center space-y-8 py-12">
              <div className="w-20 h-20 bg-emerald-600/20 text-emerald-400 rounded-[2rem] flex items-center justify-center border border-emerald-500/30">
                <CreditCard size={40} />
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-black">Clé API requise pour la vidéo</h3>
                <p className="text-slate-400 text-sm max-w-md">
                  Pour accéder au moteur de rendu vidéo, veuillez sélectionner une clé API Google Cloud valide.
                </p>
                <a 
                  href="https://ai.google.dev/gemini-api/docs/billing" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-emerald-400 text-xs font-bold hover:underline"
                >
                  <Info size={14} /> Guide de configuration <ExternalLink size={12} />
                </a>
              </div>
              <button 
                onClick={handleSelectKey}
                className="px-10 py-5 bg-emerald-600 text-white rounded-2xl font-black shadow-xl shadow-emerald-600/20 hover:bg-emerald-500 transition-all flex items-center gap-3"
              >
                <RefreshCcw size={20} /> Sélectionner ma clé
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-6">
                <div className="flex justify-between items-end">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400">Votre Scénario</label>
                  <span className="text-[10px] text-slate-500 font-bold">MOTEUR : GOOGLE VEO 3.1</span>
                </div>
                <div className="relative group">
                  <textarea 
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Décrivez le paysage de Casamance que vous voulez voir..."
                    rows={4}
                    className="w-full bg-slate-900 border border-white/10 rounded-[2rem] px-8 py-6 text-white focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all resize-none font-medium text-lg"
                  />
                  <div className="absolute -bottom-4 right-8">
                    <button 
                      onClick={generateVideo}
                      disabled={isGenerating || !prompt.trim()}
                      className={`px-10 py-5 rounded-2xl font-black flex items-center gap-3 shadow-2xl transition-all ${
                        isGenerating || !prompt.trim() 
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                        : 'bg-emerald-600 text-white hover:bg-emerald-500 hover:-translate-y-1'
                      }`}
                    >
                      {isGenerating ? (
                        <Loader2 size={24} className="animate-spin" />
                      ) : (
                        <Sparkles size={24} />
                      )}
                      Générer le Film
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-white/5 space-y-4">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Idées de tournage</p>
                <div className="flex flex-wrap gap-2">
                  {presets.map((p, i) => (
                    <button 
                      key={i} 
                      onClick={() => setPrompt(p)}
                      className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold text-slate-400 hover:text-white hover:bg-emerald-600 hover:border-emerald-500 transition-all"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Video Display Area - UTILISATION DE IFRAME */}
        <div className="relative aspect-video rounded-[3.5rem] overflow-hidden bg-slate-900 border-4 border-white/5 shadow-[inset_0_0_100px_rgba(0,0,0,0.8)] flex flex-col items-center justify-center group">
          {isGenerating ? (
            <div className="space-y-6 text-center animate-in fade-in duration-700">
              <div className="relative">
                <div className="w-24 h-24 border-4 border-emerald-600/30 border-t-emerald-600 rounded-full animate-spin"></div>
                <Film className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-emerald-600" size={32} />
              </div>
              <p className="text-emerald-400 font-black tracking-widest uppercase text-xs animate-pulse">
                {statusMessage}
              </p>
            </div>
          ) : videoUrl ? (
            <iframe 
              src={videoUrl}
              className="w-full h-full border-none animate-in zoom-in duration-1000"
              allow="autoplay; encrypted-media; fullscreen"
              title="Résultat de la génération vidéo IA"
            />
          ) : (
            <div className="text-center space-y-4 opacity-30 group-hover:opacity-50 transition-opacity">
              <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mx-auto border border-white/10">
                <Play size={40} className="ml-2 text-emerald-500" />
              </div>
              <p className="text-sm font-black uppercase tracking-[0.3em]">En attente de script</p>
            </div>
          )}

          {/* Overlays */}
          <div className="absolute top-8 left-8 flex items-center gap-3">
             <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse shadow-[0_0_10px_rgba(220,38,38,0.8)]"></div>
             <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Lecteur Iframe Sécurisé</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] flex items-start gap-6">
              <div className="p-4 bg-emerald-500/10 text-emerald-400 rounded-2xl"><Monitor size={24}/></div>
              <div className="space-y-2">
                <h4 className="font-bold">Affichage Iframe</h4>
                <p className="text-sm text-slate-500 leading-relaxed">Le contenu est diffusé via une iframe pour une compatibilité maximale et une fluidité optimale sur tous les réseaux.</p>
              </div>
           </div>
           <div className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] flex items-start gap-6">
              <div className="p-4 bg-amber-500/10 text-amber-400 rounded-2xl"><AlertCircle size={24}/></div>
              <div className="space-y-2">
                <h4 className="font-bold">Ressources Cloud</h4>
                <p className="text-sm text-slate-500 leading-relaxed">La génération est un processus complexe qui nécessite quelques minutes. Une fois prête, la vidéo s'affichera instantanément.</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default CinemaPage;
