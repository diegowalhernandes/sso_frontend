'use client';

import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { isAuthenticated } from '@/lib/auth';

type ServiceRequest = {
  id: number;
  title: string;
  description: string;
  providerName: string;
  status: string;
};

export default function ServiceRequestsPage() {
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [providerName, setProviderName] = useState('');
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const loadRequests = async () => {
    try {
      const response = await api.get('/service_requests');
      setRequests(response.data || []);
    } catch (err) {
      setError('Falha ao carregar pedidos.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }
    loadRequests();
  }, [router]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    setActionLoading(true);

    try {
      await api.post('/service_requests', {
        title,
        description,
        providerName,
      });
      setTitle('');
      setDescription('');
      setProviderName('');
      await loadRequests();
    } catch (err) {
      setError('Falha ao criar pedido.');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-xl font-semibold">Novo Pedido de Serviço</h2>
        <form onSubmit={handleSubmit} className="mt-3 space-y-3">
          <input
            className="w-full rounded-md border p-2 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            placeholder="Título"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input
            className="w-full rounded-md border p-2 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            placeholder="Nome do fornecedor"
            value={providerName}
            onChange={(e) => setProviderName(e.target.value)}
            required
          />
          <textarea
            className="w-full rounded-md border p-2 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            placeholder="Descrição do serviço"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            rows={4}
          />
          <button
            type="submit"
            className="rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-500 disabled:opacity-60"
            disabled={actionLoading}
          >
            {actionLoading ? 'Criando...' : 'Criar Pedido'}
          </button>
        </form>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-xl font-semibold">Pedidos de Serviço</h2>
        {loading ? (
          <p className="mt-2">Carregando...</p>
        ) : error ? (
          <p className="mt-2 text-red-600">{error}</p>
        ) : requests.length ? (
          <ul className="mt-3 space-y-2">
            {requests.map((request) => (
              <li key={request.id} className="rounded-lg border border-slate-200 p-3">
                <h3 className="font-semibold">{request.title}</h3>
                <p className="text-sm text-slate-600">Fornecedor: {request.providerName}</p>
                <p className="text-sm text-slate-600">Status: {request.status}</p>
                <p className="text-sm mt-1">{request.description}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2">Nenhum pedido encontrado.</p>
        )}
      </div>
    </div>
  );
}
