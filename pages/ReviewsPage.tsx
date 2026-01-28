import React, { useState, useEffect } from 'react';
import { Review } from '../types';
import { Star, MessageCircle, Send, Quote, Loader2 } from 'lucide-react';
import { supabase } from '../supabase';

const ReviewsPage: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newReview, setNewReview] = useState({
    author: '',
    content: '',
    rating: 5
  });

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      if (data) {
        setReviews(data.map((r: any) => ({
          id: r.id,
          author: r.author,
          content: r.content,
          rating: r.rating,
          date: new Date(r.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
          avatar: r.avatar_url || `https://i.pravatar.cc/150?u=${r.author}`
        })));
      }
    } catch (err) {
      console.error('Erreur chargement avis:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      const { error } = await supabase
        .from('reviews')
        .insert([{
          author: newReview.author,
          content: newReview.content,
          rating: newReview.rating,
          user_id: user?.id || null,
          avatar_url: `https://i.pravatar.cc/150?u=${newReview.author}`
        }]);

      if (error) throw error;

      setNewReview({ author: '', content: '', rating: 5 });
      fetchReviews(); // Recharger la liste
    } catch (err) {
      console.error('Erreur publication avis:', err);
      alert('Erreur lors de la publication de votre avis.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left: Form */}
        <div className="lg:col-span-1 space-y-8">
          <div className="space-y-4">
            <h1 className="text-3xl font-bold text-slate-900">Votre Avis Compte</h1>
            <p className="text-slate-600">Partagez vos souvenirs de voyage avec la communauté.</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100 space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">Votre Nom</label>
              <input 
                required
                type="text"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                value={newReview.author}
                onChange={e => setNewReview({...newReview, author: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">Note (1-5)</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(s => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setNewReview({...newReview, rating: s})}
                    className={`p-2 rounded-lg transition-colors ${
                      newReview.rating >= s ? 'text-amber-500' : 'text-slate-300'
                    }`}
                  >
                    <Star size={24} fill={newReview.rating >= s ? 'currentColor' : 'none'} />
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">Commentaire</label>
              <textarea 
                required
                rows={4}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                value={newReview.content}
                onChange={e => setNewReview({...newReview, content: e.target.value})}
              ></textarea>
            </div>
            <button disabled={isSubmitting} className="w-full py-4 bg-emerald-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-emerald-500 transition-colors">
              {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : <><Send size={18} /> Publier mon avis</>}
            </button>
          </form>
        </div>

        {/* Right: List */}
        <div className="lg:col-span-2 space-y-8">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <MessageCircle className="text-emerald-600" />
            Témoignages récents
          </h2>

          {isLoading ? (
            <div className="py-20 flex justify-center">
              <Loader2 className="animate-spin text-emerald-600" size={40} />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reviews.map(rev => (
                <div key={rev.id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow relative">
                  <Quote className="absolute top-4 right-4 text-slate-100" size={40} />
                  <div className="space-y-4 relative">
                    <div className="flex items-center gap-1 text-amber-500">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={14} fill={i < rev.rating ? 'currentColor' : 'none'} />
                      ))}
                    </div>
                    <p className="text-slate-600 text-sm italic leading-relaxed">"{rev.content}"</p>
                  </div>
                  <div className="flex items-center gap-3 pt-4 border-t border-slate-50">
                    <img src={rev.avatar} alt={rev.author} className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">{rev.author}</h4>
                      <span className="text-[10px] text-slate-400 font-medium uppercase tracking-tighter">{rev.date}</span>
                    </div>
                  </div>
                </div>
              ))}
              {reviews.length === 0 && (
                <div className="col-span-full py-20 text-center text-slate-400 italic">
                  Aucun avis pour le moment. Soyez le premier à partager votre expérience !
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReviewsPage;