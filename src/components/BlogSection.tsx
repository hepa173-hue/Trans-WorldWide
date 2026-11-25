import React, { useState } from 'react';
import { getBlogPosts } from '../data/servicesData';
import { Language } from '../types';
import { ArrowUpRight, X, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface BlogSectionProps {
  isLightMode?: boolean;
}

const BLOG_UI: Record<
  Language,
  {
    eyebrow1: string;
    eyebrow2: string;
    title: string;
    subtitle: string;
    readArticle: string;
    closeAria: string;
    closeBtn: string;
  }
> = {
  ca: {
    eyebrow1: 'Coneixement & Recerca',
    eyebrow2: 'Blog Corporatiu',
    title: 'Innovació en moviment',
    subtitle: 'Anàlisis sobre descarbonització, telemetria d’última generació i l’evolució del transport connectat.',
    readArticle: 'Llegir Article',
    closeAria: "Tancar modal d'article",
    closeBtn: 'Tancar Lectura',
  },
  es: {
    eyebrow1: 'Conocimiento e Investigación',
    eyebrow2: 'Blog Corporativo',
    title: 'Innovación en movimiento',
    subtitle: 'Análisis sobre descarbonización, telemetría de última generación y la evolución del transporte conectado.',
    readArticle: 'Leer Artículo',
    closeAria: 'Cerrar modal de artículo',
    closeBtn: 'Cerrar Lectura',
  },
  en: {
    eyebrow1: 'Insights & Research',
    eyebrow2: 'Corporate Journal',
    title: 'Innovation in motion',
    subtitle: 'Technical briefs on freight decarbonization, next-generation telemetry, and connected corridor architecture.',
    readArticle: 'Read Article',
    closeAria: 'Close article modal',
    closeBtn: 'Close Reader',
  },
};

export const BlogSection: React.FC<BlogSectionProps> = () => {
  const { language } = useLanguage();
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

  const posts = getBlogPosts(language);
  const t = BLOG_UI[language];
  const selectedPost = selectedPostId ? posts.find((p) => p.id === selectedPostId) || null : null;

  return (
    <section id="blog" className="py-24 relative transition-colors duration-300 bg-[#DCF7E6] text-[#0F2942] border-y border-[#9BE0B8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-[#D9027D] uppercase mb-3">
              <span>{t.eyebrow1}</span>
              <span aria-hidden="true">·</span>
              <span>{t.eyebrow2}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance text-[#0F2942]">
              {t.title}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#2B4C6B]">
              {t.subtitle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article
              key={post.id}
              onClick={() => setSelectedPostId(post.id)}
              className="group rounded-2xl border transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl flex flex-col justify-between cursor-pointer overflow-hidden bg-[#CBE6FA] border-[#8EC5EC] hover:border-[#D9027D]"
            >
              {post.image && (
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0F2942]">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover object-center transform group-hover:scale-110 transition-transform duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/60 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-[#D9027D] text-white shadow">
                      {post.category}
                    </span>
                  </div>
                </div>
              )}

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 text-[11px] text-[#15803D] font-bold mb-3">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold group-hover:text-[#D9027D] transition-colors leading-snug mb-3 text-[#0F2942]">
                    {post.title}
                  </h3>

                  <p className="text-xs leading-relaxed mb-6 line-clamp-3 text-[#2B4C6B]">
                    {post.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#8EC5EC] flex items-center justify-between">
                  <span className="text-[11px] text-[#2B4C6B] font-medium">{post.date}</span>
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#D9027D] text-white text-xs font-bold uppercase tracking-wider group-hover:bg-[#B80069] transition-colors shadow-sm">
                    <span>{t.readArticle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Blog Article Reader Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2942]/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#E7FAEE] text-[#0F2942] rounded-xl border border-[#9BE0B8] max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative">
            <button
              onClick={() => setSelectedPostId(null)}
              className="absolute top-5 right-5 p-2 rounded-lg bg-[#D9027D] hover:bg-[#B80069] text-white transition-colors cursor-pointer"
              aria-label={t.closeAria}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 text-xs text-[#D9027D] font-bold mb-3">
              <span className="uppercase tracking-wider">{selectedPost.category}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedPost.readTime}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#2B4C6B]">{selectedPost.date}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-[#0F2942] mb-6 leading-tight">
              {selectedPost.title}
            </h3>

            <div className="space-y-4 text-[#2B4C6B] text-sm sm:text-base leading-relaxed border-t border-[#9BE0B8] pt-6">
              {selectedPost.content.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#9BE0B8] flex justify-end">
              <button
                onClick={() => setSelectedPostId(null)}
                className="px-6 py-2 text-xs font-bold uppercase tracking-wider bg-[#D9027D] hover:bg-[#B80069] text-white rounded-md transition-colors cursor-pointer"
              >
                {t.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
