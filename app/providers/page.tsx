'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { isAuthenticated } from '@/lib/auth';

type Provider = {
  id: number;
  name: string;
  category: string;
  email: string;
};

export default function ProvidersPage() {
  const [providers, setProviders] = useState<Provider[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }
    (async () => {
      try {
        const response = await api.get('/providers');
        setProviders(response.data || []);
      } catch (err) {
        setError('Erro ao buscar fornecedores.');
      } finally {
        setLoading(false);
      }
    })();
  }, [router]);

  const filtered = useMemo(
    () => providers.filter((item) => item.name.toLowerCase().includes(query.toLowerCase()) || item.category.toLowerCase().includes(query.toLowerCase())),
    [providers, query]
  );

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-xl font-semibold">Fornecedores</h2>
        <input
          className="mt-3 w-full rounded-lg border p-2 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Pesquisar por nome ou categoria"
        />
      </div>

      {loading ? (
        <p>Carregando fornecedores...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {filtered.length > 0 ? (
            filtered.map((provider) => (
              <div key={provider.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-800">{provider.name}</h3>
                <p className="text-sm text-slate-600">Categoria: {provider.category}</p>
                <p className="text-sm text-slate-600">Email: {provider.email}</p>
              </div>
            ))
          ) : (
            <p>Nenhum fornecedor encontrado</p>
          )}
        </div>
      )}
    </div>
  );
}
