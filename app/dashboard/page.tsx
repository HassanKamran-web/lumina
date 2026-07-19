"use client";
import { useState, useEffect } from "react";
import { Search, Trash2, X, ImagePlus, Sparkles, Eye, EyeOff } from 'lucide-react';
import { CldUploadWidget } from 'next-cloudinary';
import Link from 'next/link';
import { useSession } from "next-auth/react";
import Navbar from "../components/Navbar";
import { toast } from "react-hot-toast";
import Swal from 'sweetalert2';

export default function Home() {
  const [topic, setTopic] = useState("");
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [getpostloading, setGetpostloading] = useState(false);
  const { data: session } = useSession();
  const [imageUrl, setImageUrl] = useState("");

  const filteredPosts = posts.filter((post: any) =>
    post.title?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const fetchPosts = async () => {
    setGetpostloading(true);
    try {
      const res = await fetch("/api/generate");
      const data = await res.json();
      if (Array.isArray(data)) setPosts(data);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to fetch posts");
    } finally {
      setGetpostloading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const generateBlog = async () => {
    if (!topic) return toast.error("Please enter a topic to generate a blog!");
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, imageUrl }),
      });
      const newPost = await res.json();

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to generate blog, try again!");
      }
      toast.success("Blog generated successfully!");
      setPosts(prevPosts => [newPost.savedPost, ...prevPosts]);
      setTopic("");
      setImageUrl("");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "something went wrong, try again!");
    } finally {
      setLoading(false);
    }
  };

  const toggleVisibility = async (id: number, currentStatus: boolean) => {
    await fetch("/api/generate", {
      method: "PATCH",
      body: JSON.stringify({ id, isPublic: !currentStatus }),
    });
    fetchPosts();
  };

  const deletePost = async (id: number) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      iconColor: '#ef4444',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#18181b',
      confirmButtonText: 'Yes, delete it!',
      background: '#09090b',
      color: '#fff'
    });
    if (!result.isConfirmed) return;
    try {
      const res = await fetch("/api/generate", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (!res.ok) throw new Error("Failed to delete post");
      setPosts(posts.filter(post => post.id !== id));
      toast.success("Post deleted successfully!");
    } catch (error) {
      toast.error("Failed to delete post");
    }
  };

  if (getpostloading) return (
    <div className="bg-[#030303] min-h-screen flex items-center justify-center">
      <div className="relative w-10 h-10">
        <div className="absolute inset-0 rounded-full border-2 border-zinc-800"></div>
        <div className="absolute inset-0 rounded-full border-t-2 border-primary animate-spin"></div>
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-[#030303] text-zinc-100 selection:bg-primary/20 p-4 md:p-8">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 py-12 space-y-16">

        {/* Minimal Typography Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900/80 border border-zinc-800 text-xs text-zinc-400 backdrop-blur-md">
            <Sparkles size={12} className="text-primary" />
            <span>Next Generation AI Architecture</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent tracking-tight">
            Lumina AI Engine
          </h1>
          <p className="text-zinc-500 max-w-md mx-auto text-xs md:text-sm leading-relaxed">
            Generate micro-targeted, high-fidelity technical blog posts instantly from a single architectural prompt.
          </p>
        </div>

        {/* Dynamic Glassmorphic Control Deck */}
        <div className="space-y-4 max-w-4xl mx-auto">
          <div className="bg-zinc-900/30 backdrop-blur-xl p-2.5 rounded-2xl border border-zinc-800/80 flex flex-col md:flex-row gap-3 shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] focus-within:border-zinc-700/80 focus-within:shadow-[0_0_50px_-12px_rgba(var(--primary-rgb),0.15)] transition-all duration-500 items-center">
            <input
              type="text"
              placeholder="Design an ecosystem strategy around Next.js..."
              className="flex-1 bg-transparent p-4 outline-none text-zinc-200 placeholder:text-zinc-600 text-sm md:text-base w-full tracking-wide"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />

            <div className="flex items-center gap-2 w-full md:w-auto flex-col sm:flex-row">
              <CldUploadWidget
                uploadPreset="lumina_preset"
                onSuccess={(result: any) => setImageUrl(result.info.secure_url)}
                options={{
                  styles: {
                    palette: {
                      window: "#09090b", sourceBg: "#09090b", windowBorder: "#27272a",
                      tabIcon: "#ffffff", inactiveTabIcon: "#a1a1aa", menuIcons: "#ffffff",
                      link: "#00b4d8", action: "#27272a", inProgress: "#00b4d8",
                      complete: "#22c55e", error: "#ef4444", textDark: "#ffffff", textLight: "#ffffff"
                    }
                  }
                }}
              >
                {({ open }) => (
                  <button
                    type="button"
                    onClick={() => open()}
                    className="flex items-center w-full sm:w-fit justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 px-5 py-3.5 rounded-xl transition-all cursor-pointer whitespace-nowrap active:scale-[0.98] text-xs font-medium tracking-wide"
                  >
                    <ImagePlus size={16} />
                    <span>{imageUrl ? "Asset Connected" : "Attach Asset"}</span>
                  </button>
                )}
              </CldUploadWidget>

              <button
                onClick={generateBlog}
                disabled={loading}
                className="bg-primary hover:bg-primary/90 text-black px-8 py-3.5 w-full sm:w-fit rounded-xl font-bold transition-all disabled:opacity-50 cursor-pointer active:scale-[0.97] text-sm tracking-wide shadow-lg shadow-primary/10 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                ) : (
                  "Compile"
                )}
              </button>
            </div>
          </div>

          {/* Asset Preview Frame */}
          {imageUrl && (
            <div className="flex justify-center md:justify-start animate-in fade-in slide-in-from-top-3 duration-300">
              <div className="relative group rounded-xl overflow-hidden border border-zinc-800 shadow-2xl p-1 bg-zinc-900/40 backdrop-blur-md">
                <img src={imageUrl} alt="Attached asset" className="w-36 h-20 object-cover rounded-lg" />
                <button
                  onClick={() => setImageUrl("")}
                  className="absolute cursor-pointer top-2 right-2 bg-black/80 hover:bg-red-500/20 hover:text-red-400 backdrop-blur-md rounded-full p-1.5 text-zinc-400 transition-all duration-200"
                >
                  <X size={12} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Dashboard Index Space */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-900 pb-5">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-zinc-200">System Logs</h2>
              <p className="text-xs text-zinc-500">Manage and browse deployments</p>
            </div>
            
            {/* Minimal Search Field */}
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-600" />
              <input
                type="text"
                placeholder="Filter logs..."
                className="block w-full pl-10 pr-10 py-2.5 bg-zinc-900/30 border border-zinc-800/80 rounded-xl text-zinc-300 text-xs placeholder:text-zinc-600 focus:outline-none focus:border-zinc-700 focus:bg-zinc-900/50 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300">
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Architectural Cards Grid */}
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredPosts.map((post) => (
                <div 
                  key={post.id || Math.random()} 
                  className="group relative bg-zinc-900/20 backdrop-blur-sm rounded-2xl border border-zinc-900 hover:border-zinc-800/80 hover:bg-zinc-900/40 transition-all duration-300 flex flex-col justify-between overflow-hidden p-5 space-y-4"
                >
                  <div className="space-y-4">
                    {/* Integrated Modern Floating Image Frame */}
                    {post.image && (
                      <Link href={"/post/" + post.id} className="w-full h-36 rounded-xl overflow-hidden block relative border border-zinc-800/50">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-transparent" />
                      </Link>
                    )}

                    {/* Metadata & Description Stack */}
                    <div className="space-y-2">
                      <Link href={"/post/" + post.id} className="block group/title">
                        <h3 className="text-sm font-bold text-zinc-200 group-hover/title:text-primary transition-colors line-clamp-2 leading-snug tracking-wide">
                          {post.title}
                        </h3>
                      </Link>
                      <p className="text-zinc-500 text-xs line-clamp-3 leading-relaxed font-normal">
                        {post.content}
                      </p>
                    </div>
                  </div>

                  {/* Operational Footer Bar */}
                  <div className="pt-4 border-t border-zinc-900/80 flex items-center justify-between gap-2">
                    {/* Scope Switch */}
                    <button
                      onClick={() => toggleVisibility(post.id, post.isPublic)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-900/60 border border-zinc-800/50 hover:border-zinc-700 text-zinc-400 hover:text-zinc-200 transition-all cursor-pointer text-[10px] font-medium uppercase tracking-wider"
                    >
                      {post.isPublic ? <Eye size={12} className="text-emerald-500" /> : <EyeOff size={12} className="text-zinc-600" />}
                      <span>{post.isPublic ? "Public" : "Private"}</span>
                    </button>

                    {/* Meta Action Deck */}
                    <div className="flex items-center gap-1.5">
                      {post.tags && (
                        <span className="text-[10px] font-mono text-zinc-600 bg-zinc-950/40 px-2 py-0.5 rounded border border-zinc-900">
                          #{post.tags.split(',')[0].trim()}
                        </span>
                      )}
                      <button
                        className="cursor-pointer text-zinc-600 hover:text-red-400 hover:bg-red-500/5 p-1.5 rounded-lg border border-transparent hover:border-red-500/10 transition-all"
                        onClick={() => deletePost(post.id)}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 border border-dashed border-zinc-900 rounded-2xl bg-zinc-900/5">
              <p className="text-zinc-600 text-xs italic">
                No active records discovered in this workspace.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}