
import React from 'react';
import { Link } from 'react-router-dom';
import { TESTIMONIALS } from '../data';
import { Quote, Star } from 'lucide-react';

const TestimonialsPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-16">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900">Ils ont adoré la Casamance</h1>
        <p className="text-slate-600 text-lg">
          Découvrez les récits de voyage et les expériences vécues par nos visiteurs du monde entier.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {TESTIMONIALS.map((testimonial) => (
          <div 
            key={testimonial.id} 
            className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative group hover:shadow-xl hover:border-emerald-100 transition-all duration-300"
          >
            <div className="absolute top-6 right-8 text-emerald-50 opacity-50 group-hover:text-emerald-100 transition-colors">
              <Quote size={64} fill="currentColor" />
            </div>
            
            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-1 text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    fill={i < testimonial.rating ? 'currentColor' : 'none'} 
                    className={i < testimonial.rating ? 'text-amber-500' : 'text-slate-200'}
                  />
                ))}
              </div>

              <p className="text-slate-700 text-lg leading-relaxed italic">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4 pt-6 border-t border-slate-50">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.author} 
                  className="w-14 h-14 rounded-full border-2 border-emerald-50 shadow-sm"
                />
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">{testimonial.author}</h4>
                  <p className="text-sm text-emerald-600 font-medium">{testimonial.date}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-emerald-900 rounded-[3rem] p-12 text-center text-white space-y-6 relative overflow-hidden">
        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
          <h2 className="text-3xl font-bold">Prêt pour votre propre aventure ?</h2>
          <p className="text-emerald-100/80">
            Rejoignez les milliers de voyageurs qui ont découvert le sud du Sénégal avec nous.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/booking" className="px-8 py-4 bg-white text-emerald-900 rounded-full font-bold hover:bg-emerald-50 transition-colors">
              Réserver maintenant
            </Link>
            <Link to="/reviews" className="px-8 py-4 bg-emerald-800 text-white rounded-full font-bold hover:bg-emerald-700 transition-colors border border-emerald-700">
              Laisser un avis
            </Link>
          </div>
        </div>
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default TestimonialsPage;
