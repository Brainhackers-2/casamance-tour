import React, { useState } from 'react';
import { DISHES, ACTIVITIES, DRINKS } from '../data';
import { Utensils, Droplets, Leaf, Flame, ArrowRight, Heart, GlassWater, ChefHat, Sparkles, MapPin, X, BookOpen, Clock, Wallet, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Dish, Drink } from '../types';

const GastronomyPage: React.FC = () => {
  const culinaryActivities = ACTIVITIES.filter(a => a.type === 'Gastronomie');
  const [selectedItem, setSelectedItem] = useState<{item: Dish | Drink, type: 'dish' | 'drink'} | null>(null);

  // Helper function to build booking links consistently
  const getBookingLink = (item: Dish | Drink, itemType: 'dish' | 'drink') => {
    const region = 'region' in item ? item.region : 'Basse-Casamance';
    return `/booking?type=Gastronomie&item=${encodeURIComponent('Atelier Cuisine: ' + item.name)}&region=${encodeURIComponent(region)}`;
  };

  return (
    <div className="bg-white min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2000&auto=format&fit=crop" 
          className="absolute inset-0 w-full h-full object-cover"
          alt="Table Casamançaise"
        />
        <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-[1px]"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-6 py-2 bg-emerald-600/90 text-white text-xs font-black uppercase tracking-[0.2em] rounded-full">
            <ChefHat size={14} /> Académie Culinaire
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white leading-tight drop-shadow-2xl">
            Gastronomie <br/> <span className="text-amber-400 italic">Casamançaise</span>
          </h1>
          <p className="text-white/90 text-lg md:text-xl font-medium max-w-2xl mx-auto">
            Une immersion dans une cuisine de transmission, où chaque plat raconte un peuple, un climat et une histoire.
          </p>
        </div>
      </section>

      {/* 2. LES PLATS - AVEC PRIX ET RECETTES */}
      <section className="max-w-7xl mx-auto px-4 py-24 space-y-16">
        <div className="flex flex-col md:flex-row items-end justify-between gap-6 border-b border-slate-100 pb-12">
          <div className="space-y-4">
            <h2 className="text-4xl font-black text-slate-900">Nos Plats Emblématiques</h2>
            <p className="text-slate-500 text-lg">Explorez les saveurs qui font la fierté de nos foyers et apprenez les secrets de leur préparation.</p>
          </div>
          <div className="flex items-center gap-3 px-6 py-3 bg-amber-50 text-amber-700 rounded-2xl font-bold text-sm">
            <Wallet size={18} /> Prix moyens affichés
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {DISHES.map((dish) => (
            <div key={dish.id} className="group bg-white rounded-[3rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col">
              <div className="relative h-72 overflow-hidden">
                <img src={dish.image} alt={dish.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute top-6 left-6 flex flex-col gap-2">
                  <span className="px-4 py-2 bg-white/95 text-emerald-900 text-[10px] font-black rounded-full uppercase tracking-widest shadow-lg">
                    {dish.region}
                  </span>
                </div>
                <div className="absolute bottom-6 right-6">
                  <span className="px-5 py-2 bg-emerald-600 text-white text-sm font-black rounded-2xl shadow-xl">
                    {dish.price}
                  </span>
                </div>
              </div>
              <div className="p-8 flex-grow space-y-6">
                <h3 className="text-2xl font-black text-slate-900 group-hover:text-emerald-600 transition-colors">{dish.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed line-clamp-3">{dish.description}</p>
                <div className="flex flex-wrap gap-2">
                  {dish.ingredients.slice(0, 3).map((ing, i) => (
                    <span key={i} className="px-3 py-1 bg-slate-50 text-slate-400 text-[10px] font-bold rounded-full uppercase">
                      {ing}
                    </span>
                  ))}
                  {dish.ingredients.length > 3 && <span className="text-[10px] text-slate-300 font-bold">+{dish.ingredients.length - 3} plus</span>}
                </div>
                <div className="flex gap-2">
                   <button 
                    onClick={() => setSelectedItem({ item: dish, type: 'dish' })}
                    className="flex-1 py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-600 transition-all group/btn"
                  >
                    <BookOpen size={18} />
                    Détails
                  </button>
                  <Link 
                    to={getBookingLink(dish, 'dish')}
                    className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl hover:bg-emerald-600 hover:text-white transition-all flex items-center justify-center"
                    title="Réserver un atelier"
                  >
                    <Calendar size={20} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. BAR À JUS - AVEC PRIX ET RECETTES */}
      <section className="bg-slate-50 py-24 px-4">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-black text-slate-900">Fraîcheur Tropicale : La Magie des Jus Naturels</h2>
            <p className="text-slate-500">Goûtez à la pureté des fruits de la forêt, cueillis et pressés selon les méthodes artisanales de nos villages.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {DRINKS.map((drink) => (
              <div key={drink.id} className="bg-white rounded-[2.5rem] p-4 shadow-sm hover:shadow-xl transition-all flex flex-col h-full">
                <div className="relative h-64 rounded-[2rem] overflow-hidden mb-6">
                  <img src={drink.image} className="w-full h-full object-cover" alt={drink.name} />
                  <div className="absolute top-4 right-4 bg-amber-400 text-white text-xs font-black px-4 py-2 rounded-xl shadow-lg">
                    {drink.price}
                  </div>
                </div>
                <div className="px-4 space-y-4 flex-grow">
                  <h4 className="text-2xl font-black text-slate-900">{drink.name}</h4>
                  <p className="text-slate-500 text-sm">{drink.description}</p>
                  <div className="flex items-start gap-2 text-emerald-600 bg-emerald-50 p-3 rounded-2xl">
                    <Heart size={14} className="mt-1 flex-shrink-0" />
                    <span className="text-[10px] font-bold">{drink.benefits}</span>
                  </div>
                </div>
                <div className="p-4 pt-6 flex gap-2">
                  <button 
                    onClick={() => setSelectedItem({ item: drink, type: 'drink' })}
                    className="flex-1 py-3 border-2 border-slate-900 text-slate-900 rounded-xl font-bold text-sm hover:bg-slate-900 hover:text-white transition-all flex items-center justify-center gap-2"
                  >
                    Recette
                  </button>
                  <Link 
                    to={getBookingLink(drink, 'drink')}
                    className="p-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-500 transition-all flex items-center justify-center"
                    title="Réserver un atelier boisson"
                  >
                    <Calendar size={18} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RECIPE MODAL / DRAWER */}
      {selectedItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-end animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setSelectedItem(null)}></div>
          <div className="relative w-full max-w-2xl h-full bg-white shadow-2xl overflow-y-auto animate-in slide-in-from-right duration-500 p-8 md:p-12 space-y-10">
            <button 
              onClick={() => setSelectedItem(null)}
              className="absolute top-8 right-8 p-3 hover:bg-slate-100 rounded-full transition-colors"
            >
              <X size={24} />
            </button>

            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-widest rounded-full">
                La Recette pas à pas
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900">{selectedItem.item.name}</h2>
              <div className="flex flex-wrap gap-4 text-sm font-bold text-slate-400">
                <span className="flex items-center gap-2"><Clock size={16} /> ~45-60 mins</span>
                <span className="flex items-center gap-2 text-emerald-600"><Wallet size={16} /> Coût moyen : {selectedItem.item.price}</span>
              </div>
            </div>

            <div className="relative h-64 md:h-80 rounded-[2.5rem] overflow-hidden shadow-xl">
              <img src={selectedItem.item.image} className="w-full h-full object-cover" alt={selectedItem.item.name} />
            </div>

            <div className="space-y-8">
              <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3">
                <Utensils className="text-emerald-600" /> Ingrédients Nécessaires
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {(selectedItem.type === 'dish' ? (selectedItem.item as Dish).ingredients : ['Fruits frais', 'Sucre', 'Eau pure', 'Herbes aromatiques']).map((ing, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    <span className="text-sm font-bold text-slate-700">{ing}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-8 pb-6">
              <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3">
                <Flame className="text-orange-500" /> Étapes de Préparation
              </h3>
              <div className="space-y-6">
                {selectedItem.item.recipe.map((step, i) => (
                  <div key={i} className="flex gap-6 items-start group">
                    <div className="w-10 h-10 flex-shrink-0 bg-slate-100 text-slate-400 font-black rounded-xl flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-all">
                      {i + 1}
                    </div>
                    <p className="text-slate-600 leading-relaxed pt-2 font-medium">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="p-8 bg-amber-50 rounded-[2rem] border border-amber-100 space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-amber-900 font-bold">Réserver l'atelier pour ce plat</p>
                <Link to={getBookingLink(selectedItem.item, selectedItem.type)} className="p-4 bg-amber-600 text-white rounded-xl shadow-lg hover:scale-105 transition-transform">
                  <ArrowRight />
                </Link>
              </div>
              <p className="text-xs text-amber-700 opacity-70 italic">Le tarif de l'atelier dépend du nombre de participants (base 15.000 FCFA).</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GastronomyPage;