
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LOCATIONS, REGIONS } from '../data';
import { MapPin, Filter, Search, ArrowRight } from 'lucide-react';
import { Region } from '../types';
import { useTranslation } from '../LanguageContext';

const VisitPage: React.FC = () => {
  const { t } = useTranslation();
  const [selectedRegion, setSelectedRegion] = useState<Region | 'Tous'>('Tous');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLocations = LOCATIONS.filter(loc => {
    const matchesRegion = selectedRegion === 'Tous' || loc.region === selectedRegion;
    const matchesSearch = loc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          loc.city.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-slate-900">{t('visit.title')}</h1>
          <p className="text-slate-600">{t('visit.subtitle')}</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder={t('visit.search')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white transition-all shadow-sm"
            />
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-200">
            <Filter size={16} className="text-emerald-600" />
            <select 
              className="bg-transparent border-none focus:ring-0 text-sm font-medium text-slate-700"
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value as any)}
            >
              <option value="Tous">{t('visit.all')}</option>
              {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredLocations.map(loc => (
          <div key={loc.id} className="group glass rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
            <div className="relative h-64 overflow-hidden">
              <img 
                src={loc.image} 
                alt={loc.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold text-emerald-600 uppercase tracking-widest">
                {t(`cat.${loc.category.toLowerCase()}`)}
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">{loc.name}</h3>
                  <div className="flex items-center gap-1 text-slate-500 text-sm mt-1">
                    <MapPin size={14} />
                    {loc.city}, {loc.region}
                  </div>
                </div>
              </div>
              <p className="text-slate-600 text-sm line-clamp-2 leading-relaxed">
                {loc.description}
              </p>
              <Link 
                to={`/visit/${loc.id}`}
                className="w-full py-3 bg-emerald-50 text-emerald-700 font-bold rounded-xl hover:bg-emerald-600 hover:text-white transition-all flex items-center justify-center gap-2"
              >
                {t('nav.explorer')} <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        ))}
        {filteredLocations.length === 0 && (
          <div className="col-span-full py-20 text-center space-y-4">
            <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto text-slate-400">
              <Search size={40} />
            </div>
            <p className="text-slate-500 font-medium">Aucun lieu ne correspond à votre recherche.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VisitPage;
