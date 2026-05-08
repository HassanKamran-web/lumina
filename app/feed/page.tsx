"use client";
import React, { useEffect, useState } from 'react';
import { Search, Calendar, User, ArrowRight, ArrowLeft, Router } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';

export default function FeedPage() {
  const [publicposts, setPublicposts] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const router = useRouter()

  const getPosts = async () => {
    try {
      const res = await fetch("/api/posts/public");
      const data = await res.json();
      if (Array.isArray(data)) setPublicposts(data);
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to fetch posts");
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to fetch posts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPosts();
  }, []);

  const filteredPosts = publicposts.filter(post =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.tags?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100 pb-20">
      {/* Header Section */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-dark-bg/80 border-b border-zinc-800/50 px-6 py-4">
        <div className="max-w-4xl flex justify-between items-center">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 cursor-pointer text-zinc-400 hover:text-primary transition-colors group"
          >
            <ArrowLeft className="w-5 h-5  group-hover:-translate-x-1 transition-transform" />
            <span>Back to Feed</span>
          </button>
        </div>
      </nav>
      <div className="max-w-7xl mx-auto px-6 pt-24 pb-12">

        <div className='flex items-center flex-col'>
          <h1 className="text-4xl text-center md:text-5xl font-bold mb-4 text-white ">
            Explore AI Blogs
          </h1>
          <p className="text-zinc-400 text-center max-w-2xl mb-8">
            Explore AI-generated blogs shared by the Lumina community.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
          <input
            autoFocus
            type="text"
            placeholder="Search blogs by title or keywords..."
            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-2xl  py-3 pl-12 pr-4 focus:outline-none focus:border-primary/50 transition-all"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Posts Grid */}
      {/* Posts Masonry Layout */}
      <div className="max-w-7xl mx-auto px-6">
        {filteredPosts.length > 0 ? (
          /* Grid ki jagah Columns use kiya taaki heights alag alag rahein */
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8 [column-fill:balance]">
            {filteredPosts.map((post) => (
              <div key={post.id} className="break-inside-avoid">
                <Link href={`/post/${post.id}`} className="block">
                  <article className="group bg-zinc-900/30 border border-zinc-800/50 rounded-3xl overflow-hidden hover:border-zinc-700 transition-all flex flex-col h-fit">

                    {/* Image Section - Pinterest mein images ki height auto honi chahiye */}
                    {post.image && (
                      <div className="relative w-full overflow-hidden">
                        <img
                          src={post.image}
                          alt={post.title}
                          /* h-52 hataya taaki image apni natural height le sake */
                          className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-zinc-950/60 to-transparent" />
                      </div>
                    )}

                    {/* Content Section */}
                    <div className="p-6 flex flex-col">
                      <div className="flex items-center gap-3 text-xs text-zinc-500 mb-4">
                        <span className="flex items-center gap-1">
                          <Calendar size={14} />
                          {new Date(post.createdAt).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-1 uppercase tracking-wider">
                          <User size={14} />
                          {post.author?.name || "Anonymous"}
                        </span>
                      </div>

                      <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>

                      {/* line-clamp-3 hataya taaki text jitna lamba ho card utna expand kare */}
                      <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
                        {post.content}
                      </p>

                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-zinc-800/50">
                        <span className="text-xs font-medium text-primary px-3 py-1 bg-primary/10 rounded-full">
                          #{post.tags?.split(',')[0] || 'AI'}
                        </span>
                        <div className="text-zinc-500 group-hover:text-white flex items-center gap-1 text-sm font-medium transition-all">
                          Read More <ArrowRight size={16} />
                        </div>
                      </div>
                    </div>
                  </article>
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-zinc-900/20 rounded-3xl border border-dashed border-zinc-800">
            <p className="text-zinc-500">No posts found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}