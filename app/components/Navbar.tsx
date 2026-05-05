"use client";
import React from 'react';
import { signOut, useSession } from "next-auth/react";
import { LogOut, User, LayoutDashboard, Settings } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const { data: session } = useSession();
  const router = useRouter()

  return (
    <nav className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-md rounded-lg mb-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo Section */}
          <div  className="flex items-center gap-1">
            <div onClick={()=>{router.push('/'); router.refresh()}} className="h-14 w-14 rounded-lg flex items-center justify-center font-bold text-white">
              <img  className='h-full w-full object-cover' src="/icon.png" alt="Lumina Logo" />
            </div>
            <span className='text-2xl text-white font-bold hidden lg:block'>Lumina</span>
          </div>

          

          {/* User Profile & Logout Section */}
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end">
              <span className="text-sm font-semibold text-white">{session?.user?.name}</span>
              <span className="text-xs text-zinc-500">{session?.user?.email}</span>
            </div>
            
            {/* Divider */}
            <div className="h-8 w-px bg-zinc-800 mx-2 hidden sm:block"></div>

            {/* Logout Button */}
            <button 
              onClick={() => signOut({ callbackUrl: '/' })}
              className="flex cursor-pointer items-center gap-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white px-4 py-2 rounded-xl text-sm font-medium transition-all active:scale-95 border border-red-500/20"
            >
              <LogOut size={18} />
              <span className="hidden md:inline cursor-pointer">Logout</span>
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}