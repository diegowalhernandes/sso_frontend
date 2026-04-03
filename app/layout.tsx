import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'ServiceHub (Next + FastAPI)',
  description: 'Frontend para o backend FastAPI',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <header className="border-b border-slate-200 bg-white shadow-sm">
          <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
            <h1 className="text-lg font-bold text-indigo-600">ServiceHub</h1>
            <div className="space-x-3 text-sm font-medium text-slate-700">
              <Link className="hover:text-indigo-600" href="/">Home</Link>
              <Link className="hover:text-indigo-600" href="/dashboard">Dashboard</Link>
              <Link className="hover:text-indigo-600" href="/providers">Fornecedores</Link>
              <Link className="hover:text-indigo-600" href="/service-requests">Pedidos</Link>
              <Link className="hover:text-indigo-600" href="/reviews">Avaliações</Link>
            </div>
          </nav>
        </header>
        <main className="mx-auto w-full max-w-6xl p-4">{children}</main>
      </body>
    </html>
  );
}
