import Link from 'next/link';

export default function Home() {
  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-800">Bem-vindo ao ServiceHub</h2>
        <p className="mt-2 text-slate-600">
          Plataforma de exemplo para gerenciamento de fornecedores, pedidos de serviço e avaliações.
          Faça login ou cadastre-se para começar.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/login" className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-500">
            Login
          </Link>
          <Link href="/register" className="rounded-lg bg-slate-200 px-4 py-2 text-slate-700 hover:bg-slate-300">
            Cadastro
          </Link>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        <Card title="Dashboard" description="Resumo do usuário, motra as métricas e menu de navegação" />
        <Card title="Fornecedores" description="Busca e filtro de prestadores" />
        <Card title="Pedidos de Serviço" description="Listagem e criação de novos pedidos" />
        <Card title="Avaliações" description="Listar avaliações e criar novas" />
      </section>
    </div>
  );
}

function Card({ title, description }: { title: string; description: string }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-xl font-semibold text-slate-800">{title}</h3>
      <p className="mt-2 text-slate-600">{description}</p>
    </article>
  );
}
