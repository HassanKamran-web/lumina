"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {  Mail, Lock, ArrowRight, Loader2 } from 'lucide-react';
import { signIn } from 'next-auth/react';
import {useRouter} from "next/navigation";
import toast from 'react-hot-toast';

export default function LoginPage() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
        
      const res = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false
      });
      

      if (res?.error) {
          setMessage("Invalid Email or Password");
        } else {
            setMessage('Successfully Login')
            toast.success("Logged in successfully!");
            router.push("/dashboard")
            router.refresh()
      }
    } catch (err) {
      setMessage("An error occurred while logging in.");
      toast.error(err instanceof Error ? err.message : "An error occurred while logging in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg flex items-center justify-center p-6 text-white font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-10">
          <Link href="/" className="text-4xl font-extrabold text-primary tracking-tight">Lumina</Link>
          <p className="text-zinc-500 mt-2">Welcome back!</p>
        </div>

        <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl backdrop-blur-xl shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-5">

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 h-5 w-5 text-zinc-500" />
                <input 
                  type="email" 
                  placeholder="name@example.com"
                  required
                  className="w-full bg-dark-bg border border-zinc-800 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400 ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 h-5 w-5 text-zinc-500" />
                <input 
                  type="password" 
                  placeholder="••••••••"
                  required
                  className="w-full bg-dark-bg border border-zinc-800 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>
            </div>

            {message && (
              <div className={`p-3 rounded-lg text-sm text-center ${message.includes("Success") ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"}`}>
                {message}
              </div>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-primary cursor-pointer hover:bg-primary/90 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-70"
            >
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : (
                <>Login <ArrowRight className="h-5 w-5" /></>
              )}
            </button>
          </form>

          {/* Login Link */}
          <p className="text-center text-zinc-500 mt-8 text-sm">
            Don't have an acccount {' '}
            <Link href="/register" className="text-primary hover:underline font-medium">Sign up</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}