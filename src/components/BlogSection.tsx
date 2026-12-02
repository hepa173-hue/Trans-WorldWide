import React, { useState } from 'react';
import { getBlogPosts } from '../data/servicesData';
import { Language } from '../types';
import { ArrowUpRight, X, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from './SafeImage';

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
    eyebrow1: 'Actualitat Logística',
    eyebrow2: 'Publicacions',
    title: 'Notes operatives i sostenibilitat en ruta',
    subtitle: 'Casos pràctics sobre consolidació portuària, repartiment elèctric urbà i gestió de cadena de fred.',
    readArticle: 'Llegir Article',
    closeAria: "Tancar modal d'article",
    closeBtn: 'Tancar Lectura',
  },
  es: {
    eyebrow1: 'Actualidad Logística',
    eyebrow2: 'Publicaciones',
    title: 'Notas operativas y sostenibilidad en ruta',
    subtitle: 'Casos prácticos sobre consolidación portuaria, reparto eléctrico urbano y gestión de cadena de frío.',
    readArticle: 'Leer Artículo',
    closeAria: 'Cerrar modal de artículo',
    closeBtn: 'Cerrar Lectura',
  },
  en: {
    eyebrow1: 'Freight Insights',
    eyebrow2: 'Operations Journal',
    title: 'Field notes & supply chain sustainability',
    subtitle: 'Practical case studies covering container terminal turnaround, electric urban vans, and pharmaceutical cold storage.',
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
        <div className="max-w-2xl mb-14">
          <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#D9027D] uppercase mb-3">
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article
              key={post.id}
              onClick={() => setSelectedPostId(post.id)}
              className="group rounded-2xl border transition-all duration-300 hover:shadow-xl flex flex-col justify-between cursor-pointer overflow-hidden bg-[#CBE6FA] border-[#8EC5EC] hover:border-[#D9027D]"
            >
              {post.image && (
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0F2942]">
                  <SafeImage
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                </div>
              )}

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono font-bold mb-3 text-[#D9027D]">
                    <span className="uppercase">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 text-[#15803D]">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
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
              className="absolute top-5 right-5 z-10 p-2 rounded-lg bg-[#D9027D] hover:bg-[#B80069] text-white transition-colors cursor-pointer"
              aria-label={t.closeAria}
            >
              <X className="w-5 h-5" />
            </button>

            {selectedPost.image && (
              <div className="aspect-[16/9] rounded-lg overflow-hidden border border-[#9BE0B8] mb-5">
                <SafeImage
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 text-xs text-[#D9027D] font-bold mb-3">
              <span className="uppercase tracking-wider">{selectedPost.category}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#15803D]">{selectedPost.readTime}</span>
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
