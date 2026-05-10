"use client";
import { useState, useEffect } from "react";
import { FaTrashCan } from "react-icons/fa6";
import { IoToggle } from "react-icons/io5";
import { Search, Trash2, X, ImagePlus } from 'lucide-react';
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
  const [searchQuery, setSearchQuery] = useState("")
  const [getpostloading, setGetpostloading] = useState(false)
  const { data: session } = useSession();
  const [imageUrl, setImageUrl] = useState("")



  const filteredPosts = posts.filter((post: any) =>
    post.title?.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const fetchPosts = async () => {
    setGetpostloading(true);
    try {
      const res = await fetch("/api/generate");
      const data = await res.json();
      if (Array.isArray(data)) setPosts(data);
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Something went wrong");
      }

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
        body: JSON.stringify({
          topic,
          imageUrl
        }),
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
      cancelButtonColor: '#27272a',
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
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to delete post");
      }
      setPosts(posts.filter(post => post.id !== id));
      toast.success("Post deleted successfully!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to delete post");
    }
  }
  if (getpostloading) return (

    <div className="bg-dark-bg min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
    </div>
  );

  return (
    <main className="min-h-screen bg-dark-bg text-white p-6 md:p-12">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-8 md:px-12 md:py-12 space-y-10 md:space-y-12">

        {/* Header Section */}
        <div className="text-center space-y-3 md:space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary tracking-tight">
            Lumina AI
          </h1>
          <p className="text-zinc-400 text-sm md:text-lg px-4">
            Generate professional blogs in seconds using AI.
          </p>
        </div>

        <div className="space-y-4">

          <div className="bg-zinc-900/50 p-2 rounded-2xl border border-zinc-800 flex flex-col md:flex-row gap-2 shadow-lg items-center">
            <input
              type="text"
              placeholder="Enter a topic (e.g. Next.js vs React in 2026)"
              className="flex-1 bg-transparent p-4 outline-none text-white placeholder:text-zinc-600 text-sm md:text-base w-full"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />

            <div className="flex items-center gap-2 w-full md:w-auto flex-col lg:flex-row md:flex-row">
              {/* CLOUDINARY WIDGET BUTTON */}
              <CldUploadWidget
                uploadPreset="lumina_preset"
                onSuccess={(result: any) => {
                  setImageUrl(result.info.secure_url);
                }}
                // Yahan se customization shuru hoti hai
                options={{
                  styles: {
                    palette: {
                      window: "#18181b",        
                      sourceBg: "#18181b",      
                      windowBorder: "#27272a",  
                      tabIcon: "#ffffff",       
                      inactiveTabIcon: "#a1a1aa", 
                      menuIcons: "#ffffff",
                      link: "#00b4d8",          
                      action: "#3f3f46",       
                      inProgress: "#00b4d8",    
                      complete: "#22c55e",      
                      error: "#ef4444",         
                      textDark: "#ffffff",      
                      textLight: "#ffffff"      
                    },
                    fonts: {
                      default: null,
                      "'Poppins', sans-serif": {
                        url: "https://fonts.googleapis.com/css?family=Poppins",
                        active: true
                      }
                    }
                  }
                }}
              >
                {({ open }) => (
                  <button
                    type="button"
                    onClick={() => open()}
                    className="flex items-center w-full lg:w-fit justify-center gap-2 flex-1 md:w-max bg-zinc-800 border border-zinc-700 text-zinc-400 px-5 py-3 rounded-xl hover:border-primary/50 transition-all cursor-pointer whitespace-nowrap"
                  >
                    <ImagePlus size={18} />
                    <span className="text-xs md:text-sm">{imageUrl ? "Image Attached ✅" : "Add Image"}</span>
                  </button>
                )}
              </CldUploadWidget>

              {/* GENERATE BUTTON */}
              <button
                onClick={generateBlog}
                disabled={loading}
                className="bg-primary hover:bg-primary/80 px-8 py-3.5 w-full lg:w-fit md:w-fit rounded-xl font-bold transition-all disabled:opacity-50 cursor-pointer active:scale-95 text-sm md:text-base flex-1 md:flex-none"
              >
                {loading ? "..." : "Generate"}
              </button>
            </div>
          </div>

          {/* IMAGE PREVIEW */}
          {imageUrl && (
            <div className="flex animate-in fade-in slide-in-from-top-2">
              <div className="relative w-32 h-20 md:w-40 md:h-24 rounded-xl overflow-hidden border-2 border-primary/20 shadow-xl group">
                <img src={imageUrl} alt="Preview" className="w-full h-full aspect-video object-cover" />
                <button
                  onClick={() => setImageUrl("")}
                  className="absolute  cursor-pointer top-1 right-1 bg-red-500/80 backdrop-blur-md rounded-full p-1 text-white hover:bg-red-600 transition-colors"
                >
                  <X size={14} />
                </button>

              </div>
            </div>
          )}

        </div>

        {/* Posts Display Section */}
        <div className="grid gap-6">
          <h2 className="text-xl md:text-2xl font-semibold border-b border-zinc-800 pb-4">
            Recent Generations
          </h2>

          {/* Search Bar Container */}
          <div className="relative w-full group">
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

          {/* Posts Cards Grid */}
          <div className="grid gap-4 md:gap-6">
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post) => (
                <div key={post.id || Math.random()} className="relative bg-zinc-900 p-5 md:p-6 rounded-xl border border-zinc-800 hover:border-primary/50 transition-all group">

                  {/* Action Header: Toggle & Delete */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] md:text-xs text-zinc-500 uppercase tracking-wider font-semibold">
                        {post.isPublic ? "Public" : "Private"}
                      </span>

                      <button
                        onClick={() => toggleVisibility(post.id, post.isPublic)}
                        className={`relative cursor-pointer inline-flex h-5 w-10 md:h-6 md:w-11 items-center rounded-full transition-colors focus:outline-none ${post.isPublic ? "bg-primary" : "bg-zinc-700"
                          }`}
                      >
                        <span
                          className={`inline-block h-3 w-3 md:h-4 md:w-4 transform rounded-full bg-white transition-transform ${post.isPublic ? "translate-x-5 md:translate-x-6" : "translate-x-1"
                            }`}
                        />
                      </button>
                    </div>

                    <button
                      className="cursor-pointer text-zinc-500 hover:text-red-500 transition-colors p-1"
                      onClick={() => deletePost(post.id)}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  {/* Post Link Body */}
                  <Link href={"/post/" + post.id}>
                    {post.image && (
                      <div className="w-full h-48 mb-4 overflow-hidden rounded-xl">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <h3 className="text-lg md:text-xl font-bold text-primary mb-2 group-hover:underline">
                      {post.title}
                    </h3>
                    <p className="text-zinc-400 text-sm md:text-base line-clamp-3 leading-relaxed mb-4">
                      {post.content}
                    </p>
                  </Link>

                  {/* Tags Wrap */}
                  <div className="flex flex-wrap gap-2">
                    {post.tags?.split(',').map((tag: string) => (
                      <span key={tag} className="bg-zinc-800 text-zinc-300 text-[10px] md:text-xs px-3 py-1 rounded-full border border-zinc-700/50">
                        #{tag.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-zinc-500 italic px-2 py-10 text-center border border-dashed border-zinc-800 rounded-xl">
                No posts found.
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}