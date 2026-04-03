'use client';

import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { isAuthenticated } from '@/lib/auth';

type Review = {
  id: number;
  providerName: string;
  rating: number;
  comment: string;
};

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [providerName, setProviderName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const loadReviews = async () => {
    try {
      const response = await api.get('/reviews');
      setReviews(response.data || []);
    } catch {
      setError('Falha ao carregar avaliações.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }
    loadReviews();
  }, [router]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setActionLoading(true);
    setError('');

    try {
      await api.post('/reviews', {
        providerName,
        rating,
        comment,
      });
      setProviderName('');
      setRating(5);
      setComment('');
      await loadReviews();
    } catch {
      setError('Erro ao enviar avaliação.');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-xl font-semibold">Nova Avaliação</h2>
        <form onSubmit={handleSubmit} className="mt-3 space-y-3">
          <input
            value={providerName}
            onChange={(e) => setProviderName(e.target.value)}
            placeholder="Nome do fornecedor"
            className="w-full rounded-md border p-2 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            required
          />
          <div className="flex items-center gap-3">
            <label className="text-sm">Nota:</label>
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="rounded-md border p-2"
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Comentário"
            required
            rows={3}
            className="w-full rounded-md border p-2 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          />
          {error && <p className="text-red-600">{error}</p>}
          <button
            type="submit"
            className="rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-500 disabled:opacity-60"
            disabled={actionLoading}
          >
            {actionLoading ? 'Enviando...' : 'Enviar Avaliação'}
          </button>
        </form>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-xl font-semibold">Avaliações</h2>
        {loading ? (
          <p className="mt-2">Carregando...</p>
        ) : reviews.length ? (
          <ul className="mt-3 space-y-2">
            {reviews.map((review) => (
              <li key={review.id} className="rounded-lg border border-slate-200 p-3">
                <p className="font-semibold">{review.providerName}</p>
                <p className="text-sm text-slate-600">Nota: {review.rating} / 5</p>
                <p className="mt-1 text-slate-600">{review.comment}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2">Nenhuma avaliação disponível.</p>
        )}
      </div>
    </div>
  );
}
