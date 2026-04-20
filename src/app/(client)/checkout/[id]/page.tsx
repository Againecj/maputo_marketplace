'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Smartphone, ShieldCheck, Loader2, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  
  const [phone, setPhone] = useState('84 ');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  // Hardcoded valor para MVP mock
  const amountToPay = 500;

  const handlePayment = async () => {
    if (phone.length < 9) return;
    setStatus('loading');
    
    // Simula o delay do Webhook M-Pesa (API real call entraria aqui)
    await new Promise(resolve => setTimeout(resolve, 3500));
    
    setStatus('success');
    // Redireciona para homepage dos pedidos passados alguns segundos
    setTimeout(() => {
      router.push('/explore'); // Iria para /orders no fluxo real
    }, 2000);
  };

  if (status === 'success') {
    return (
       <main className="min-h-screen bg-[#1A8A2B] flex flex-col items-center justify-center p-6 text-white text-center">
         <CheckCircle2 className="w-24 h-24 mb-6 shadow-lg rounded-full animate-bounce" />
         <h1 className="text-3xl font-extrabold mb-2">Pagamento Retido Seguro!</h1>
         <p className="text-[#a4e1ae] text-lg max-w-[280px]">O dinheiro só será enviado ao prestador após confirmares o fim do serviço.</p>
       </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col pb-6">
      {/* Header */}
      <div className="bg-white px-6 pt-6 pb-4 border-b border-gray-200 flex items-center gap-4 sticky top-0 z-10">
         <Link href={`/provider/${id}`} className="p-2 -ml-2 rounded-full active:bg-gray-100 transition-colors">
            <ArrowLeft className="w-6 h-6 text-gray-900"/>
         </Link>
         <h1 className="font-bold text-lg text-gray-900">Resumo do Pedido</h1>
      </div>

      <div className="flex-1 px-6 pt-6">
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm mb-6">
           <h2 className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-2">A pagar</h2>
           <div className="flex items-end gap-1 mb-4">
              <span className="text-4xl font-extrabold text-gray-900">{amountToPay}</span>
              <span className="text-gray-500 font-bold text-lg mb-1">MT</span>
           </div>
           
           <div className="h-px bg-gray-100 w-full my-4"></div>

           <div className="flex items-start gap-3 mt-4 text-green-700 bg-green-50 p-3 rounded-xl border border-green-100">
             <ShieldCheck className="w-6 h-6 shrink-0"/>
             <p className="text-sm font-medium">Pagamento em "Escrow" (Retido). O Kaya Marketplace protege o teu dinheiro até o trabalho estar concluído.</p>
           </div>
        </div>

         <h2 className="font-bold text-gray-900 mb-4 text-lg">Pagar com M-Pesa</h2>
         <div className="bg-white rounded-2xl p-2 border border-gray-200 focus-within:border-[#E50000] focus-within:ring-1 focus-within:ring-[#E50000] transition-all flex items-center mb-8">
            <div className="bg-gray-50 p-4 rounded-xl mr-2">
               <Smartphone className="w-6 h-6 text-gray-500" />
            </div>
            <div className="flex-1">
               <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Número M-Pesa</label>
               <input 
                 type="tel"
                 value={phone}
                 onChange={(e) => setPhone(e.target.value)}
                 className="w-full text-xl font-bold bg-transparent outline-none text-gray-900" 
                 placeholder="84 000 0000"
               />
            </div>
         </div>
      </div>

      <div className="px-6">
         <button 
           onClick={handlePayment}
           disabled={status === 'loading'}
           className="w-full bg-[#E50000] hover:bg-[#CC0000] text-white font-bold py-5 rounded-2xl text-lg shadow-lg active:scale-95 transition-all flex justify-center items-center gap-2 disabled:opacity-80"
         >
           {status === 'loading' ? (
             <>
               <Loader2 className="w-6 h-6 animate-spin"/>
               A processar no ecrã...
             </>
           ) : (
             `Confirmar Pagamento`
           )}
         </button>
         <p className="text-center text-xs text-gray-400 font-medium mt-4">
           Receberá um *Prompt* no seu telemóvel para colocar o PIN do M-Pesa.
         </p>
      </div>
    </main>
  );
}
