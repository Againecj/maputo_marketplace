'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';

export default function LoginPage() {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'PHONE' | 'OTP'>('PHONE');

  const handleSendOtp = async () => {
    // Integração: await supabase.auth.signInWithOtp({ phone: '+258' + phone })
    setStep('OTP');
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col justify-center px-6 py-8">
      <div className="max-w-md w-full mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-extrabold text-[#111]">Entrar no Serviço</h1>
          <p className="mt-2 text-gray-500 font-medium">Usa o teu contacto mz</p>
        </div>
        
        {step === 'PHONE' ? (
          <div className="space-y-6">
            <div className="flex rounded-2xl shadow-sm border border-gray-300 bg-white overflow-hidden focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
              <span className="p-4 bg-gray-50 border-r border-gray-200 text-gray-600 font-semibold px-5 text-lg">+258</span>
              <input 
                type="tel" 
                placeholder="84 000 0000" 
                className="flex-1 p-4 text-xl outline-none font-medium text-gray-800 bg-white"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <button 
              onClick={handleSendOtp}
              className="w-full bg-[#E50000] hover:bg-[#CC0000] text-white font-bold py-5 rounded-2xl text-lg shadow-lg active:scale-95 transition-transform"
            >
              Receber SMS
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <input 
              type="number" 
              placeholder="000 000" 
              className="w-full p-5 text-center tracking-[0.5em] text-3xl font-bold border border-gray-300 rounded-2xl outline-none focus:border-blue-600 shadow-sm transition-all"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <button className="w-full bg-[#1A8A2B] hover:bg-[#126b1e] text-white font-bold py-5 rounded-2xl text-lg shadow-lg active:scale-95 transition-transform">
              Confirmar PIN
            </button>
          </div>
        )}
        
        {step === 'PHONE' && (
           <p className="text-center text-sm font-medium text-gray-500 mt-8">
              Ainda não tens conta? <Link href="/register" className="text-blue-600 font-bold">Regista-te grátis</Link>
           </p>
        )}
      </div>
    </main>
  );
}
