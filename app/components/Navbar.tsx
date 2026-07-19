"use client";
import React from 'react';
import { signOut, useSession } from "next-auth/react";
import { LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const { data: session } = useSession();
  const router = useRouter();

  return (
    <nav className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-md rounded-2xl mb-6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo Section */}
          <div className="flex items-center gap-2">
            <div 
              onClick={() => { router.push('/'); router.refresh(); }} 
              className="h-10 w-10 rounded-xl overflow-hidden flex items-center justify-center font-bold text-white cursor-pointer active:scale-95 transition-transform"
            >
              <img className='h-full w-full object-cover' src="/icon.png" alt="Lumina Logo" />
            </div>
            <span className='text-lg text-white font-bold hidden sm:block'>Lumina</span>
          </div>

          {/* User Profile & Logout Section */}
          <div className="flex items-center gap-4 max-w-[70%]">
            <div className="flex flex-col items-end text-right min-w-0">
              <span className="text-xs md:text-sm font-semibold text-white truncate max-w-30 sm:max-w-45">
                {session?.user?.name}
              </span>
              <span className="text-[10px] md:text-xs text-zinc-500 truncate max-w-30 sm:max-w-45">
                {session?.user?.email}
              </span>
            </div>
            
            {/* Divider */}
            <div className="h-6 w-px bg-zinc-800 mx-1 hidden sm:block"></div>

            {/* Logout Button */}
            <button 
              onClick={() => signOut({ callbackUrl: '/' })}
              className="flex cursor-pointer items-center gap-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white px-3 py-1.5 md:px-4 md:py-2 rounded-xl text-xs md:text-sm font-medium transition-all active:scale-95 border border-red-500/20 whitespace-nowrap"
            >
              <LogOut size={16} />
              <span className="hidden md:inline">Logout</span>
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}