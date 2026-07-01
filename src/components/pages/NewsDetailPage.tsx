import React, { useState, useEffect } from "react";
import { ArrowLeft, Calendar, User, Clock, Shield, Share2, BookOpen, AlertCircle } from "lucide-react";
import GlassCard from "../ui/GlassCard";
import { ProfileShimmer } from "../ui/Shimmer";
import { NewsArticle } from "../../types";

interface NewsDetailPageProps {
  newsId: string;
  onNavigate: (page: string, params?: any) => void;
}

export default function NewsDetailPage({ newsId, onNavigate }: NewsDetailPageProps) {
  const [loading, setLoading] = useState(true);
  const [article, setArticle] = useState<NewsArticle | null>(null);

  useEffect(() => {
    async function fetchArticle() {
      try {
        setLoading(true);
        const res = await fetch(`/api/news/${newsId}`);
        if (res.ok) {
          const data = await res.json();
          setArticle(data);
        }
      } catch (error) {
        console.error("Failed to load article:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchArticle();
  }, [newsId]);

  if (loading) {
    return (
      <div className="p-6">
        <ProfileShimmer />
      </div>
    );
  }

  if (!article) {
    return (
      <GlassCard className="p-12 text-center text-gray-400">
        <AlertCircle className="w-12 h-12 mx-auto mb-4 text-red-500" />
        <p className="font-semibold text-white">Article Not Found</p>
        <p className="text-xs text-gray-500 mt-1">This news item could not be retrieved.</p>
        <button
          onClick={() => onNavigate("home")}
          className="mt-6 px-4 py-2 bg-emerald-500 text-neutral-950 font-bold rounded-xl text-xs transition"
        >
          Return to Dashboard
        </button>
      </GlassCard>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto animate-fade-in pb-12">
      {/* Back Button */}
      <button
        onClick={() => onNavigate("home")}
        className="inline-flex items-center space-x-1.5 text-xs font-bold text-gray-400 hover:text-white transition bg-transparent border-0 cursor-pointer animate-fade-in"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Dashboard</span>
      </button>

      <GlassCard className="p-6 md:p-8 bg-neutral-900/40 border-white/5 space-y-6">
        {/* Category & Read Time header */}
        <div className="flex justify-between items-center text-[10px] font-extrabold uppercase tracking-widest text-cyan-400 border-b border-white/5 pb-4">
          <span className="bg-cyan-500/10 px-2.5 py-1 rounded-full">{article.category}</span>
          <span className="text-gray-500 flex items-center">
            <Clock className="w-3.5 h-3.5 mr-1" /> {article.readTime}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight leading-tight">
          {article.title}
        </h1>

        {/* Author & Date metadata bar */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 py-2 border-b border-white/5">
          <span className="flex items-center">
            <User className="w-4 h-4 text-emerald-400 mr-1.5" /> Published by {article.author}
          </span>
          <span className="flex items-center font-mono">
            <Calendar className="w-4 h-4 text-emerald-400 mr-1.5" /> {article.date}
          </span>
        </div>

        {/* Summary Blurb */}
        <p className="text-sm md:text-base font-semibold text-gray-300 leading-relaxed italic border-l-4 border-l-emerald-500 pl-4 bg-white/5 py-3 rounded-r-xl">
          &ldquo;{article.summary}&rdquo;
        </p>

        {/* Markdown Content */}
        <div className="prose prose-invert text-xs md:text-sm text-gray-300 leading-relaxed space-y-4 pt-2">
          {article.content.split("\n\n").map((para, idx) => {
            if (para.startsWith("###")) {
              return (
                <h3 key={idx} className="text-base font-black text-white tracking-tight pt-4 pb-2 uppercase text-emerald-400">
                  {para.replace("###", "").trim()}
                </h3>
              );
            }
            if (para.startsWith("####")) {
              return (
                <h4 key={idx} className="text-sm font-bold text-white tracking-tight pt-2 pb-1">
                  {para.replace("####", "").trim()}
                </h4>
              );
            }
            if (para.startsWith("-")) {
              return (
                <ul key={idx} className="list-disc list-inside pl-4 space-y-1 text-gray-300">
                  {para.split("\n").map((li, liIdx) => (
                    <li key={liIdx}>{li.replace("-", "").trim()}</li>
                  ))}
                </ul>
              );
            }
            return <p key={idx}>{para}</p>;
          })}
        </div>

        {/* Footer actions */}
        <div className="pt-6 border-t border-white/5 flex justify-end space-x-3 text-xs">
          <button
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              alert("Article link copied!");
            }}
            className="inline-flex items-center space-x-1.5 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl font-bold text-white border border-white/10 transition"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share Article</span>
          </button>
        </div>
      </GlassCard>
    </div>
  );
}
