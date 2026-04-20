'use client';

import { useState, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';
import ProviderCard from '@/components/ProviderCard';
import { supabase } from '@/lib/supabase';

// Tipo para os dados juntados
type ProviderWithUser = {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviews: number;
  zone: string;
  basePrice: number;
  imageUrl: string;
  isVerified: boolean;
};

const MOCK_FALLBACK: ProviderWithUser[] = [
  {
    id: '1',
    name: 'Carlos Matsinhe',
    category: 'Canalizador',
    rating: 4.8,
    reviews: 124,
    zone: 'Polana Cimento',
    basePrice: 500,
    imageUrl: 'https://i.pravatar.cc/150?u=carlos',
    isVerified: true,
  }
];

export default function ExplorePage() {
  const [search, setSearch] = useState('');
  const [providers, setProviders] = useState<ProviderWithUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProviders() {
      try {
        // Query complexa: provedor + utilizador + serviço base (ajustar conforme view SQL)
        // Por agora, lê os providers básicos
        const { data, error } = await supabase
          .from('providers')
          .select(`
            id,
            zone,
            is_verified,
            average_rating,
            avatar_url,
            users ( full_name ),
            services ( category, base_price_mzn )
          `);

        if (error) throw error;

        if (data && data.length > 0) {
          const formatted = data.map((d: any) => ({
            id: d.id,
            name: d.users?.full_name || 'Desconhecido',
            category: d.services?.[0]?.category || 'Serviços Gerais',
            rating: d.average_rating || 0,
            reviews: 0, // mock até tabela de reviews existir
            zone: d.zone,
            basePrice: d.services?.[0]?.base_price_mzn || 0,
            imageUrl: d.avatar_url || 'https://i.pravatar.cc/150',
            isVerified: d.is_verified,
          }));
          setProviders(formatted);
        } else {
          setProviders(MOCK_FALLBACK);
        }
      } catch (error) {
        console.error("Erro a carregar provedores, a usar Fallback", error);
        setProviders(MOCK_FALLBACK);
      } finally {
        setLoading(false);
      }
    }
    fetchProviders();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-blue-600 px-6 pt-12 pb-6 text-white rounded-b-3xl shadow-md">
        <h1 className="text-2xl font-extrabold mb-1">Encontrar Serviços</h1>
        <p className="text-blue-100 mb-6 text-sm">Profissionais de confiança em Maputo</p>
        
        <div className="flex gap-2">
          <div className="flex-1 flex items-center bg-white/10 backdrop-blur-md rounded-2xl px-4 py-3 border border-white/20 focus-within:bg-white focus-within:text-gray-900 transition-colors">
            <Search className="w-5 h-5 opacity-70" />
            <input 
              type="text" 
              placeholder="Ex: Canalizador..." 
              className="bg-transparent ml-3 outline-none w-full placeholder:text-white/60 focus:placeholder:text-gray-400"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20 active:bg-white/20 transition-colors">
            <Filter className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="px-6 mt-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-gray-900">Recomendados para si</h2>
          <span className="text-sm font-bold text-blue-600">Ver todos</span>
        </div>

        <div className="flex flex-col gap-3">
          {loading ? (
             <p className="text-center text-gray-400 py-4 font-medium">A carregar profissionais...</p>
          ) : (
             providers
               .filter(p => p.category.toLowerCase().includes(search.toLowerCase()) || p.name.toLowerCase().includes(search.toLowerCase()))
               .map((provider) => (
               <ProviderCard key={provider.id} {...provider} />
             ))
          )}
        </div>
      </div>
    </main>
  );
}
