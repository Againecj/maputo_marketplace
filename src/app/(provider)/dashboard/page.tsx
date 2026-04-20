'use client';

import { useState } from 'react';
import { Clock, MapPin, CheckCircle, Wallet2, FileText, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function ProviderDashboard() {
  // Mock Data
  const [balance, setBalance] = useState(1200); // MZN retidos
  const [pendingJobs, setPendingJobs] = useState([
     { id: '102', client: 'Ana Cliente', service: 'Fuga na banca', distance: '1.2km', total: 500, time: 'Agora', status: 'new' },
     { id: '98', client: 'Sr. Marcos', service: 'Instalação de sanita', distance: '4.5km', total: 800, time: 'Ontem', status: 'in_progress' }
  ]);

  const acceptJob = (id: string) => {
     setPendingJobs(jobs => jobs.map(j => j.id === id ? { ...j, status: 'in_progress' } : j));
  };

  const completeJob = (id: string) => {
     // Na vida real isto libertava os fundos
     setPendingJobs(jobs => jobs.filter(j => j.id !== id));
     setBalance(b => b + 500); // mock gain
  };

  return (
    <main className="min-h-screen bg-gray-50 pb-24">
       {/* Header Pro */}
       <div className="bg-[#111] px-6 pt-12 pb-8 text-white rounded-b-3xl shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
             <Wallet2 className="w-48 h-48" />
          </div>
          <div className="relative z-10 flex justify-between items-center mb-6">
             <div>
                <p className="text-gray-400 text-sm font-medium mb-1">Bem-vindo, Carlos</p>
                <h1 className="text-2xl font-bold">Painel de Trabalho</h1>
             </div>
             <div className="w-12 h-12 rounded-full relative overflow-hidden border-2 border-white/20 bg-gray-800">
                <img src="https://i.pravatar.cc/150?u=carlos" alt="Carlos" className="object-cover w-full h-full" />
             </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10 flex justify-between items-center relative z-10">
             <div>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Ganhos em Escrow</p>
                <div className="flex items-end gap-1">
                   <span className="text-3xl font-extrabold text-[#a4e1ae]">{balance}</span>
                   <span className="text-gray-400 font-bold mb-1">MT</span>
                </div>
             </div>
             <button className="bg-white text-black font-bold py-2 px-4 rounded-xl text-sm shadow-sm active:bg-gray-200">
                Levantar
             </button>
          </div>
       </div>

       <div className="px-6 mt-6">
          <h2 className="font-bold text-gray-900 mb-4 text-lg">Pedidos Novos e Ativos</h2>

          {pendingJobs.length === 0 && (
             <div className="bg-white rounded-2xl p-8 text-center border border-gray-200">
                <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500 font-medium">Nenhum pedido de momento.</p>
             </div>
          )}

          <div className="flex flex-col gap-4">
             {pendingJobs.map(job => (
                <div key={job.id} className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                   <div className="p-4 border-b border-gray-100 flex justify-between items-start">
                      <div>
                         <p className="font-bold text-gray-900">{job.service}</p>
                         <p className="text-gray-500 text-sm mb-2">{job.client}</p>
                         <div className="flex items-center gap-3 text-xs text-gray-400 font-medium">
                            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5"/> {job.distance}</span>
                            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5"/> {job.time}</span>
                         </div>
                      </div>
                      <div className="bg-green-50 text-green-700 px-2 py-1 rounded-lg text-xs font-bold">
                         + {job.total} MT
                      </div>
                   </div>
                   
                   <div className="p-3 bg-gray-50 flex gap-2">
                       {job.status === 'new' ? (
                          <>
                            <button className="flex-1 py-3 text-red-600 font-bold bg-white rounded-xl border border-red-100 shadow-sm text-sm active:bg-red-50">Recursar</button>
                            <button onClick={() => acceptJob(job.id)} className="flex-1 py-3 bg-[#1A8A2B] text-white font-bold rounded-xl shadow-md text-sm active:bg-green-800">Aceitar Serviço</button>
                          </>
                       ) : (
                          <button onClick={() => completeJob(job.id)} className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl shadow-md text-sm flex justify-center items-center gap-2 active:bg-blue-700">
                             <CheckCircle className="w-5 h-5"/>
                             Marcar como Concluído
                          </button>
                       )}
                   </div>
                </div>
             ))}
          </div>
       </div>
    </main>
  );
}
