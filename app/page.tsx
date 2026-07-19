"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Search, X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { LayoutDashboardIcon } from 'lucide-react';
import { toast } from 'react-hot-toast';


export default function Page() {
  const [publicposts, setPublicposts] = useState<any[]>([]);
  const [getpostloading, setGetpostloading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { data: session } = useSession()
  const filteredPosts = publicposts.filter((post: any) =>
    post.title.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const getPosts = async () => {
    setGetpostloading(true);
    try {
      const res = await fetch("/api/posts/public");
      const data = await res.json();
      if (Array.isArray(data)) {
        setPublicposts(data);
      }
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Something went wrong");
      }

    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to fetch posts");
    } finally {
      setGetpostloading(false);
    }
  }
  useEffect(() => {
    getPosts();
  }, []);
  if (getpostloading) return (

    <div className="bg-dark-bg min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
    </div>
  );
  return (
    <div className="min-h-screen bg-dark-bg text-white">
      {/* Navbar */}
      <nav className="border-b border-zinc-900 bg-zinc-950/40 backdrop-blur-md sticky top-0 z-50">
  <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
    
    {/* Logo Block */}
    <div className="flex items-center gap-3 group cursor-pointer">
      <div className="h-10 w-10 rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800/80 p-1 flex items-center justify-center transition-transform group-hover:scale-102 duration-300">
        <img className="h-full w-full object-cover" src="/icon.png" alt="Lumina Logo" />
      </div>
      <span className="text-xl font-black bg-linear-to-b from-white to-zinc-400 bg-clip-text text-transparent tracking-tight">
        Lumina
      </span>
    </div>

    {/* Navigation Actions */}
    <div className="flex items-center gap-6">
      <Link 
        href="/feed" 
        className="text-sm font-medium text-zinc-400 hover:text-zinc-200 transition-colors tracking-wide"
      >
        Explore
      </Link>
      
      {session ? (
        <Link 
          href="/dashboard" 
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-primary transition-colors tracking-wide"
        >
          <LayoutDashboardIcon size={16} /> 
          <span>Dashboard</span>
        </Link>
      ) : (
        <Link 
          href="/register" 
          className="bg-primary hover:bg-primary/90 text-black px-5 py-2 rounded-xl text-xs font-bold transition-all active:scale-[0.97] tracking-wide shadow-lg shadow-primary/5"
        >
          Get Started
        </Link>
      )}
    </div>

  </div>
</nav>

      {/* Hero Section */}
      <header className="py-20 px-6 text-center space-y-6">
        <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter">
          Create <span className="text-primary">AI Blogs</span> and Share Them with the World

        </h2>
        <p className="text-zinc-400 max-w-2xl mx-auto text-lg md:text-xl">
          Generate high-quality blogs using AI and publish them for others to read and explore.
        </p>
        <div className='flex  gap-3 items-center justify-center w-full'>
          <Link href={session?.user ? '/dashboard' : '/register'} className='rounded-full border border-primary mt-4 transition-all ease-in duration-200 hover:text-md cursor-pointer  bg-primary text-white hover:bg-primary/80  py-2 px-3'>
            Write With AI
          </Link>
          <Link href="/feed" className='rounded-full border mt-4 transition-all ease-in duration-200 hover:text-md cursor-pointer  border-primary hover:text-white hover:bg-primary/20 text-primary py-2 px-3'>
            Explore Blogs
          </Link>
        </div>
      </header>

      {/* Public Feed */}
      <section className="max-w-6xl mx-auto p-6">
        <h3 className="text-2xl font-bold mb-8 border-l-4 border-primary pl-4">Explore AI Blogs</h3>
        <div className="relative w-full mb-8 group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-zinc-500 group-focus-within:text-primary transition-colors" />
          </div>

          <input
          
            type="text"
            placeholder="Search your AI blogs..."
            className="block w-full pl-12 pr-10 py-3 bg-zinc-900/50 border border-zinc-800 rounded-2xl text-white text-sm md:text-base placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-500 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {
            filteredPosts.length > 0 ? (
              filteredPosts.slice(0, 6).map((post) => (
                <Link key={post.id} href={"/post/" + post.id} className="block bg-zinc-900/40  p-6 rounded-2xl border border-zinc-800 hover:border-primary/50 transition-all group">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">Public</span>
                      <span className="text-zinc-500 text-xs">by {post?.author?.name}</span>
                    </div>
                    <h4 className="text-xl cursor-pointer  font-bold mb-2 group-hover:text-primary transition">{post.title}</h4>
                    <p className="text-zinc-400 text-sm line-clamp-3 mb-4">{post.content}</p>
                    <div className="text-zinc-500 text-xs italic">#{post.tags}</div>
                  </div>
                </Link>
              ))
            ) : (
              <p className="text-zinc-500 italic px-2 py-10 text-center ">
                No posts found.
              </p>
            )
          }
        </div>
        <div className='flex items-center justify-center w-full'>
          <Link href="/feed" className='rounded-full border mt-4 transition-all ease-in duration-400 hover:text-md cursor-pointer  border-primary hover:text-white hover:bg-primary text-primary hover:scale-95 py-2 px-3'>
            Explore More
          </Link>
        </div>
      </section>
    </div>
  );
}