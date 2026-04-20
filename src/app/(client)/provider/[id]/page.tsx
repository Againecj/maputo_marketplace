'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Star, MapPin, BadgeCheck, Phone, CheckCircle, ArrowLeft } from 'lucide-react';
import { use } from 'react';

// Utilizando um Mock temporário focado no Carlos.
const mocks = {
  '1': {
    name: 'Carlos Matsinhe',
    category: 'Canalizador',
    zone: 'Polana Cimento, Maputo',
    bio: 'Mais de 15 anos a arranjar fugas de água em toda a capital. Rápido, eficaz e sempre pontual. Especialista em canalização moderna e desentupimentos difíceis.',
    rating: 4.8,
    reviewsCount: 124,
    basePrice: 500,
    imageUrl: 'https://i.pravatar.cc/300?u=carlos',
    verified: true,
  }
};

export default function ProviderPage() {
  const params = useParams();
  const id = params.id as string;
  const provider = mocks[id as keyof typeof mocks] || mocks['1'];

  return (
    <main className="min-h-screen bg-gray-50 pb-24">
      {/* Imagem de Topo e Header */}
      <div className="relative w-full h-64 bg-gray-200">
        <Image src={provider.imageUrl} alt={provider.name} fill className="object-cover" unoptimized/>
        
        <Link href="/explore" className="absolute top-6 left-6 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white cursor-pointer active:scale-95 transition-transform">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        
        <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-3xl font-extrabold text-white">{provider.name}</h1>
              {provider.verified && <BadgeCheck className="text-blue-400 w-6 h-6"/>}
            </div>
            <p className="text-blue-200 font-medium">{provider.category}</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        
        {/* Avaliações e Preço Rápido */}
        <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
           <div className="flex-1 flex flex-col items-center border-r border-gray-100">
              <div className="flex items-center gap-1 text-yellow-500 mb-1">
                 <Star className="w-5 h-5 fill-yellow-400"/>
                 <span className="font-bold text-lg text-gray-900">{provider.rating}</span>
              </div>
              <span className="text-xs text-gray-500">{provider.reviewsCount} Avaliações</span>
           </div>
           <div className="flex-1 flex flex-col items-center">
              <span className="font-bold text-lg text-blue-600">{provider.basePrice} MT</span>
              <span className="text-xs text-gray-500">Valor Base</span>
           </div>
        </div>

        {/* Sobre */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-2">Sobre</h2>
          <p className="text-gray-600 text-sm leading-relaxed">{provider.bio}</p>
        </section>

        {/* Localização */}
        <div className="flex items-center gap-3 text-gray-600 text-sm">
           <div className="bg-gray-100 p-2 rounded-lg">
             <MapPin className="w-5 h-5" />
           </div>
           <span className="font-medium">{provider.zone}</span>
        </div>
        
        <div className="pt-4">
           <h3 className="font-bold text-gray-900 mb-3">O que inclui a visita:</h3>
           <ul className="space-y-2">
             <li className="flex gap-2 items-center text-sm text-gray-600"><CheckCircle className="w-4 h-4 text-green-500"/> Deslocação ao local</li>
             <li className="flex gap-2 items-center text-sm text-gray-600"><CheckCircle className="w-4 h-4 text-green-500"/> Orçamento exato da avaria</li>
             <li className="flex gap-2 items-center text-sm text-gray-600"><CheckCircle className="w-4 h-4 text-green-500"/> Proteção Marketplace Kaya</li>
           </ul>
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-0 w-full max-w-md bg-white border-t border-gray-200 p-4 pb-8 z-50">
         <Link href={`/checkout/${id}`} className="w-full flex items-center justify-center bg-blue-600 text-white font-bold py-4 rounded-2xl text-lg shadow-lg active:bg-blue-700 active:scale-95 transition-all">
           Contratar e Pagar ({provider.basePrice} MT)
         </Link>
      </div>

    </main>
  );
}
