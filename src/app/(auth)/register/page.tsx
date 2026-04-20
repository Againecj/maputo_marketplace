'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Briefcase, UserRound, ArrowRight, ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errorDesc, setErrorDesc] = useState('');

  // Form State
  const [role, setRole] = useState<'client' | 'provider'>('client');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  
  // Provider Specific
  const [category, setCategory] = useState('');
  const [zone, setZone] = useState('');
  const [basePrice, setBasePrice] = useState('');

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleRegister = async () => {
    if (!fullName || phone.length < 9) return;
    
    setLoading(true);
    setErrorDesc('');

    try {
      // 1. Fake Auth Signup para contornar a constraint da Auth.users 
      // (Na prática, aqui usaríamos sign In via telefone OTP)
      const fakeEmail = `mock${Date.now()}@kayamz.com`;
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: fakeEmail,
        password: 'KayaPassword123!'
        // Removemos a key `phone` daqui. 
        // O Supabase bloqueia as contas se lhe mandarmos um "Phone" sem teres um provedor SMS (tipo Twilio) pago na Cloud!
        // Como guardamos o telemóvel na nossa própria tabela `users` a seguir, não precisamos de o associar no core do Auth no MVP.
      });

      // Se falhar o auth (por erro de rede do placeholder URL, ou restrições), 
      // vamos simular sucesso visual p/ MVP:
      if (authError && authError.message.includes('fetch')) {
         console.warn("Offline/Mock mode: Simulando inserção na BD.");
         await new Promise(r => setTimeout(r, 1500));
         router.push(role === 'provider' ? '/dashboard' : '/explore');
         return;
      }

      if (authError) throw authError; // Agora sim, mostra o erro Cloud real se falhar outra vez!
      if (!authData.user) throw new Error("A Base de Dados Cloud bloqueou o Registo. Confirmações de Email ativas?");

      const userId = authData.user.id;

      // 2. Criar Public User
      const { error: userError } = await supabase.from('users').insert({
        id: userId,
        full_name: fullName,
        phone_number: '+258' + phone,
        role: role
      });
      if (userError) throw userError;

      // 3. Setup de Provider Cascade
      if (role === 'provider') {
         const { error: provError } = await supabase.from('providers').insert({
           id: userId,
           zone: zone,
           is_verified: false,
           avatar_url: `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName)}`
         });
         if (provError) throw provError;

         // Criar o serviço de engate
         const { error: srvError } = await supabase.from('services').insert({
           provider_id: userId,
           title: `Serviço base de ${category}`,
           category: category,
           base_price_mzn: Number(basePrice) || 0
         });
         if (srvError) throw srvError;
         
         router.push('/dashboard'); // Redireciona novo trabalhador p/ painel
      } else {
         router.push('/explore'); // Redireciona cliente p/ explorar
      }

    } catch (err: any) {
      console.error(err);
      const errorMessage = err?.message || err?.error_description || JSON.stringify(err) || 'Ocorreu um erro no servidor.';
      setErrorDesc(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col pt-12 px-6 pb-20">
      
      {/* Header Progress */}
      <div className="flex items-center gap-4 mb-8">
         {step > 1 && (
            <button onClick={prevStep} className="p-2 bg-white rounded-full shadow-sm active:scale-95">
               <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
         )}
         <div className="flex-1">
            <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden flex">
               <div className={`h-full bg-blue-600 transition-all duration-300 ease-in-out`} style={{width: `${(step/3)*100}%`}}></div>
            </div>
            <p className="text-xs text-center text-gray-400 mt-2 font-bold uppercase tracking-widest">Passo {step} de {role === 'provider' ? '3' : '2'}</p>
         </div>
      </div>

      <div className="flex-1">
         {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
               <h1 className="text-2xl font-extrabold text-gray-900 mb-2">Bem-vindo(a) ao Kaya</h1>
               <p className="text-gray-500 mb-8">Qual é o seu principal objetivo na plataforma?</p>

               <div className="grid gap-4">
                 <button 
                   onClick={() => { setRole('client'); nextStep(); }}
                   className="flex items-center gap-4 bg-white p-6 rounded-2xl border-2 border-transparent hover:border-blue-100 shadow-sm active:bg-blue-50 transition-all text-left"
                 >
                   <div className="bg-blue-100 p-4 rounded-full text-blue-600"><UserRound className="w-8 h-8"/></div>
                   <div>
                     <h3 className="font-bold text-gray-900 text-lg">Quero Contratar</h3>
                     <p className="text-sm text-gray-500 font-medium">Buscando profissionais para a minha casa.</p>
                   </div>
                 </button>

                 <button 
                   onClick={() => { setRole('provider'); nextStep(); }}
                   className="flex items-center gap-4 bg-white p-6 rounded-2xl border-2 border-transparent hover:border-green-100 shadow-sm active:bg-green-50 transition-all text-left"
                 >
                   <div className="bg-green-100 p-4 rounded-full text-green-600"><Briefcase className="w-8 h-8"/></div>
                   <div>
                     <h3 className="font-bold text-gray-900 text-lg">Prestar Serviços</h3>
                     <p className="text-sm text-gray-500 font-medium">Oferecer meu trabalho e ganhar dinheiro.</p>
                   </div>
                 </button>
               </div>
               
               <p className="text-center text-sm font-medium text-gray-500 mt-8">
                 Já tens conta? <Link href="/login" className="text-blue-600 font-bold">Fazer Login</Link>
               </p>
            </div>
         )}

         {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
               <div>
                  <h1 className="text-2xl font-extrabold text-gray-900 mb-1">Dados Iniciais</h1>
                  <p className="text-gray-500 text-sm">Como deveremos te chamar?</p>
               </div>

               <div className="space-y-4">
                 <div>
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2 px-1">Nome Completo</label>
                    <input 
                      type="text" 
                      placeholder="Ex: Carlos Matsinhe" 
                      className="w-full bg-white border border-gray-200 rounded-2xl p-4 text-gray-900 font-medium outline-none focus:border-blue-500 shadow-sm transition-all"
                      value={fullName} onChange={e => setFullName(e.target.value)}
                    />
                 </div>

                 <div>
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2 px-1">Número de Telemóvel</label>
                    <div className="flex bg-white rounded-2xl border border-gray-200 p-1 overflow-hidden shadow-sm focus-within:border-blue-500 transition-all">
                       <span className="p-3 text-gray-500 font-bold border-r border-gray-100">+258</span>
                       <input 
                         type="tel" 
                         placeholder="840000000" 
                         className="p-3 w-full text-lg outline-none font-medium bg-transparent text-gray-900"
                         value={phone} onChange={e => setPhone(e.target.value)}
                       />
                    </div>
                 </div>
               </div>

               <button 
                 onClick={role === 'provider' ? nextStep : handleRegister}
                 disabled={!fullName || phone.length < 9 || loading}
                 className="w-full bg-blue-600 text-white font-bold py-5 rounded-2xl text-lg shadow-lg active:scale-95 transition-transform flex justify-center items-center gap-2 mt-8 disabled:opacity-50"
               >
                 {loading ? <Loader2 className="w-6 h-6 animate-spin"/> : (role === 'provider' ? 'Continuar' : 'Criar Conta')}
                 {!loading && role === 'provider' && <ArrowRight className="w-5 h-5"/>}
               </button>
               {errorDesc && <p className="text-red-500 text-sm text-center font-bold px-2">{errorDesc}</p>}
            </div>
         )}

         {step === 3 && role === 'provider' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
               <div>
                  <h1 className="text-2xl font-extrabold text-gray-900 mb-1">O teu negócio</h1>
                  <p className="text-gray-500 text-sm">Gera o teu primeiro cartão de trabalho.</p>
               </div>

               <div className="space-y-4">
                 <div>
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2 px-1">O que fazes?</label>
                    <select 
                      className="w-full bg-white border border-gray-200 rounded-2xl p-4 text-gray-900 font-medium outline-none focus:border-blue-500 shadow-sm appearance-none"
                      value={category} onChange={e => setCategory(e.target.value)}
                    >
                       <option value="">Selecionar categoria...</option>
                       <option value="Canalizador">Canalizador</option>
                       <option value="Eletricista">Eletricista</option>
                       <option value="Pintor">Pintor</option>
                       <option value="Limpeza">Serviços de Limpeza</option>
                    </select>
                 </div>

                 <div>
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2 px-1">Zona Principal (Bairro)</label>
                    <input 
                      type="text" 
                      placeholder="Ex: Alto Maé" 
                      className="w-full bg-white border border-gray-200 rounded-2xl p-4 text-gray-900 font-medium outline-none focus:border-blue-500 shadow-sm"
                      value={zone} onChange={e => setZone(e.target.value)}
                    />
                 </div>

                 <div>
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2 px-1">Preço Base (Biscate)</label>
                     <div className="flex bg-white rounded-2xl border border-gray-200 p-1 overflow-hidden shadow-sm focus-within:border-blue-500">
                       <input 
                         type="number" 
                         placeholder="Ex: 500" 
                         className="p-3 w-full text-lg outline-none font-medium bg-transparent text-gray-900"
                         value={basePrice} onChange={e => setBasePrice(e.target.value)}
                       />
                       <span className="p-3 text-gray-400 font-bold">MT</span>
                    </div>
                 </div>
               </div>

               <button 
                 onClick={handleRegister}
                 disabled={!category || !zone || !basePrice || loading}
                 className="w-full bg-[#1A8A2B] text-white font-bold py-5 rounded-2xl text-lg shadow-lg active:scale-95 transition-transform flex justify-center items-center mt-8 disabled:opacity-50 gap-2"
               >
                 {loading ? <Loader2 className="w-6 h-6 animate-spin"/> : 'Finalizar Perfil e Entrar'}
               </button>
               {errorDesc && <p className="text-red-500 text-sm text-center font-bold px-2">{errorDesc}</p>}
            </div>
         )}
      </div>
    </main>
  );
}
