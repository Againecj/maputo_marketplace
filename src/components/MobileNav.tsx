'use client';

import { Home, Compass, FileText, User } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function MobileNav() {
  const pathname = usePathname();
  
  if (pathname === '/login') return null;

  return (
    <div className="fixed bottom-0 w-full bg-white border-t border-gray-200 pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-50">
      <div className="flex justify-around items-center h-16">
        <Link href="/" className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${pathname === '/' ? 'text-blue-600' : 'text-gray-400'}`}>
          <Home className="w-6 h-6" />
          <span className="text-[10px] font-bold">Início</span>
        </Link>
        <Link href="/explore" className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${pathname === '/explore' ? 'text-blue-600' : 'text-gray-400'}`}>
          <Compass className="w-6 h-6" />
          <span className="text-[10px] font-bold">Explorar</span>
        </Link>
        <Link href="/orders" className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${pathname === '/orders' ? 'text-blue-600' : 'text-gray-400'}`}>
          <FileText className="w-6 h-6" />
          <span className="text-[10px] font-bold">Pedidos</span>
        </Link>
        <Link href="/profile" className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${pathname === '/profile' ? 'text-blue-600' : 'text-gray-400'}`}>
          <User className="w-6 h-6" />
          <span className="text-[10px] font-bold">Perfil</span>
        </Link>
      </div>
    </div>
  );
}
