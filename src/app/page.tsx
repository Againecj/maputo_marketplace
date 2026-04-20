import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-blue-600 flex flex-col justify-between p-6">
      <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6">
        <div className="w-24 h-24 bg-white rounded-3xl shadow-lg flex items-center justify-center mb-4">
          <span className="text-4xl">🛠️</span>
        </div>
        <h1 className="text-4xl font-extrabold text-white tracking-tight">Kaya <br/><span className="text-blue-200">Serviços</span></h1>
        <p className="text-blue-100 text-lg max-w-[250px]">Os melhores profissionais de Maputo, à distância de um clique.</p>
      </div>

      <div className="space-y-4 mb-8">
        <Link href="/register" className="block w-full bg-white text-blue-600 font-bold text-center py-5 rounded-2xl text-lg shadow-lg active:scale-95 transition-transform">
          Procurar Serviços (Criar Conta)
        </Link>
        <Link href="/login" className="block w-full bg-blue-700 text-white font-bold text-center py-5 rounded-2xl text-lg border border-blue-500 active:scale-95 transition-transform">
          Já tenho conta (Entrar)
        </Link>
      </div>
    </main>
  );
}
