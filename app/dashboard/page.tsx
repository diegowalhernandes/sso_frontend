'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { clearToken, isAuthenticated } from '@/lib/auth';

type User = {
  id: number;
  name: string;
  email: string;
};

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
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
        const response = await api.get('/users');
        if (Array.isArray(response.data) && response.data.length > 0) {
          setUser(response.data[0]);
        } else {
          setError('Dados de usuário não encontrados.');
        }
      } catch (err: any) {
        console.error(err);
        setError('Erro ao carregar dados do usuário.');
      } finally {
        setLoading(false);
      }
    })();
  }, [router]);

  const handleLogout = () => {
    clearToken();
    router.push('/login');
  };

  if (loading) return <p>Carregando dashboard...</p>;

  return (
    <div>
      <div className="mb-4 flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div>
          <h2 className="text-2xl font-bold">Dashboard</h2>
          {user ? (
            <p className="mt-1 text-slate-600">Bem-vindo, {user.name} ({user.email})</p>
          ) : (
            <p className="mt-1 text-slate-600">Usuário não encontrado</p>
          )}
        </div>
        <button
          onClick={handleLogout}
          className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-500"
        >
          Sair
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Panel title="Fornecedores" description="Ver e buscar prestadores" href="/providers" />
        <Panel title="Pedidos" description="Gerenciar pedidos de serviço" href="/service-requests" />
        <Panel title="Avaliações" description="Criar e ver avaliações" href="/reviews" />
      </div>

      {error && <p className="mt-4 text-red-600">{error}</p>}
    </div>
  );
}

function Panel({ title, description, href }: { title: string; description: string; href: string }) {
  return (
    <a
      href={href}
      className="block rounded-xl border border-slate-200 bg-white p-4 text-slate-700 hover:border-indigo-400 hover:shadow-md"
    >
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-slate-600">{description}</p>
    </a>
  );
}
