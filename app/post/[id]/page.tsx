"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Calendar, Tag, Share2 } from "lucide-react";
import toast from "react-hot-toast";

export default function PostDetails() {
    const { id } = useParams();
    const router = useRouter();
    const [post, setPost] = useState<any>(null);

    useEffect(() => {
        const fetchPost = async () => {
            const res = await fetch(`/api/dynamicpost?id=${id}`, {
                method: "GET",
                headers: { "Content-Type": "application/json" },
            });
            const data = await res.json();
            setPost(data[0]);
            console.log("Fetched Post:", data)
        };
        fetchPost();
    }, [id]);

    if (!post) return (
        <div className="bg-dark-bg min-h-screen flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
        </div>
    );

    return (
        <main className="min-h-screen bg-dark-bg text-white selection:bg-primary/30">

            <nav className="sticky top-0 z-50 backdrop-blur-md bg-dark-bg/80 border-b border-zinc-800/50 px-6 py-4">
                <div className="max-w-4xl mx-auto flex justify-between items-center">
                    <button
                        onClick={() => router.back()}
                        className="flex items-center gap-2 cursor-pointer text-zinc-400 hover:text-primary transition-colors group"
                    >
                        <ArrowLeft className="w-5 h-5  group-hover:-translate-x-1 transition-transform" />
                        <span>Back to Feed</span>
                    </button>
                    <button onClick={async () => { await navigator.clipboard.writeText(window.location.href); toast.success("Copied link to clipboard!")}} className="p-2 cursor-pointer hover:bg-zinc-800 rounded-full transition-colors">
                        <Share2 className="w-5 h-5 text-zinc-400" />
                    </button>
                </div>
            </nav>

            <header className="pt-16 pb-10 px-6">
                <div className="max-w-3xl mx-auto text-center space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium uppercase tracking-wider">
                        <Tag className="w-3 h-3" />
                        {post.tags || "AI Insights"}
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight bg-linear-to-b from-white to-zinc-500 bg-clip-text text-transparent">
                        {post.title}
                    </h1>

                    <div className="flex items-center justify-center gap-4 text-zinc-500 text-sm">
                        <div className="flex items-center gap-1.5">
                            <Calendar className="w-4 h-4" />
                            {new Date(post.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                        </div>
                    </div>
                </div>
            </header>

            <article className="max-w-3xl mx-auto px-6 pb-24">
                {
                    post.image && (
                        <div className="w-full h-75 md:h-112.5 bg-zinc-900 rounded-3xl border border-zinc-800 mb-12 overflow-hidden relative">
                            <img className="h-full w-full aspect-video object-cover" src={post.image || ""} alt={post.title} />
                        </div>
                    )
                }

                <div className="prose prose-invert prose-zinc max-w-none">
                    <p className="text-xl text-zinc-300 leading-relaxed first-letter:text-5xl first-letter:font-bold first-letter:text-primary first-letter:mr-3 first-letter:float-left whitespace-pre-wrap">
                        {post.content}
                    </p>
                </div>

                <footer className="mt-16 pt-8 border-t border-zinc-800 flex flex-wrap gap-4 items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                        {post.tags?.split(',').map((tag: string) => (
                            <span key={tag} className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-zinc-400">
                                #{tag.trim()}
                            </span>
                        ))}
                    </div>
                </footer>
            </article>
        </main>
    );
}