import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  ArrowRight, 
  ArrowUpRight, 
  Zap, 
  ChevronDown, 
  Calendar, 
  Clock, 
  Sparkles,
  Layers,
  Bot,
  TrendingUp,
  Download
} from 'lucide-react';
import { PageRoute } from './Navbar';
import { RadarNewsletter } from './RadarNewsletter';

interface BlogPageProps {
  onOpenAuditModal: () => void;
  onNavigatePage: (page: PageRoute) => void;
}

type BlogCategory = 'TODOS' | 'CRM' | 'MÍDIA PAGA' | 'SEO' | 'SOCIAL' | 'DESIGN THINKING';

interface ArticleItem {
  id: string;
  category: 'GESTÃO' | 'IA SEARCH' | 'CRM' | 'SEO' | 'DESIGN THINKING' | 'MÍDIA PAGA' | 'SOCIAL';
  categoryTag: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  author?: {
    name: string;
    initials: string;
    avatar?: string;
  };
}

export const BlogPage: React.FC<BlogPageProps> = ({
  onOpenAuditModal,
  onNavigatePage,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<BlogCategory>('TODOS');
  const [showMore, setShowMore] = useState(false);

  const categories: BlogCategory[] = [
    'TODOS',
    'CRM',
    'MÍDIA PAGA',
    'SEO',
    'SOCIAL',
    'DESIGN THINKING',
  ];

  const primaryArticles: ArticleItem[] = [
    {
      id: 'tendencias-moda-seo',
      category: 'GESTÃO',
      categoryTag: 'SEO & GESTÃO',
      title: 'Como prever tendências de moda usando busca orgânica?',
      excerpt: 'Utilize dados de SEO para antecipar movimentos de mercado e otimizar seu estoque com inteligência preditiva.',
      date: '18 DEZ 2025',
      readTime: '6 min',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'compras-chatgpt-loja',
      category: 'IA SEARCH',
      categoryTag: 'AEO & CHATGPT',
      title: 'Compras no ChatGPT: sua loja está pronta?',
      excerpt: 'A nova era do Answer Engine Optimization: como aparecer nos resultados das novas buscas por IA.',
      date: '04 DEZ 2025',
      readTime: '5 min',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    },
  ];

  const additionalArticles: ArticleItem[] = [
    {
      id: 'crm-retencao-b2b',
      category: 'CRM',
      categoryTag: 'CRM PREDITIVO',
      title: 'O impacto do CRM preditivo na retenção de clientes B2B',
      excerpt: 'Estratégias de lead scoring comportamental e automação de funis para aumentar o LTV e reduzir o churn.',
      date: '15 OUT 2025',
      readTime: '7 min',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'busca-generativa-seo',
      category: 'SEO',
      categoryTag: 'BUSCA GENERATIVA',
      title: 'Estratégias de SEO para a era da busca generativa',
      excerpt: 'Como estruturar entidades, schema markup e telemetria de marca para o Search Generative Experience do Google.',
      date: '02 DEZ 2025',
      readTime: '8 min',
      image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'midia-attribution-capi',
      category: 'MÍDIA PAGA',
      categoryTag: 'MÍDIA & CAPI',
      title: 'Meta CAPI e Enhanced Conversions: O fim da perda de dados',
      excerpt: 'Como recuperar até 35% de conversões perdidas por bloqueadores de cookies via mensuração server-side.',
      date: '20 NOV 2025',
      readTime: '6 min',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    },
  ];

  const allArticlesList = showMore ? [...primaryArticles, ...additionalArticles] : primaryArticles;

  // Filter based on search and category
  const filteredArticles = allArticlesList.filter((art) => {
    const matchesSearch =
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      activeCategory === 'TODOS' ||
      art.category.toUpperCase() === activeCategory.toUpperCase() ||
      (activeCategory === 'SEO' && art.category === 'GESTÃO') ||
      (activeCategory === 'MÍDIA PAGA' && art.category === 'MÍDIA PAGA');

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="w-full flex flex-col bg-[#000604] text-white font-familjen min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-16 lg:pt-36 lg:pb-20 overflow-hidden bg-gradient-to-b from-[#000604] via-[#000604] to-[#0D0F0D]">
        {/* Radial Glows */}
        <div 
          aria-hidden="true" 
          className="pointer-events-none absolute top-[-50px] right-[-50px] w-[650px] h-[650px] bg-[#0DF205]/10 rounded-full blur-[180px]"
        />
        <div 
          aria-hidden="true" 
          className="pointer-events-none absolute top-[200px] left-[-150px] w-[500px] h-[500px] bg-[#26D3AB]/10 rounded-full blur-[160px]"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
          
          {/* Header Texts */}
          <div className="space-y-4 max-w-4xl">
            <div className="text-xs font-bold text-[#0DF205] uppercase tracking-[4.4px] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0DF205] shadow-[0_0_6px_#0DF205]" />
              <span>INSIGHTS</span>
            </div>

            <h1 className="text-6xl sm:text-8xl lg:text-[110px] font-bold text-[#E3E3DF] tracking-tight leading-[0.95]">
              Blog<span className="text-[#0DF205]">.</span>
            </h1>

            <p className="text-lg sm:text-2xl text-[#B9CCAF] font-light leading-relaxed max-w-3xl pt-2">
              Explorando a intersecção entre dados, IA e performance digital para moldar o futuro do e-commerce.
            </p>
          </div>

          {/* Search & Category Filter Bar */}
          <div className="p-2 sm:p-3 bg-[#1A1C1A]/80 border border-[#3B4B35]/20 backdrop-blur-xl rounded-2xl flex flex-col md:flex-row items-stretch md:items-center gap-3 sm:gap-4 shadow-xl">
            
            {/* Search Input Box */}
            <div className="relative flex-1 md:max-w-xs">
              <div className="relative flex items-center bg-[#0D0F0D] border border-[#3B4B35]/30 rounded-xl px-4 py-3 sm:py-3.5 shadow-inner">
                <Search className="w-4 h-4 text-[#84967C] shrink-0 mr-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar artigos..."
                  className="w-full bg-transparent text-sm text-[#E3E3DF] placeholder-[#84967C]/50 focus:outline-none"
                />
              </div>
            </div>

            {/* Category Filter Pills (Scrollable on mobile) */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 sm:px-5 py-2.5 sm:py-3 rounded-lg text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-[#00FF00] text-[#013A00] shadow-[0_4px_16px_rgba(0,255,0,0.3)] scale-[1.02]'
                        : 'bg-[#333533]/30 border border-[#3B4B35]/20 text-[#B9CCAF] hover:text-white hover:bg-[#333533]/60'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

          </div>

        </div>
      </section>

      {/* 2. FEATURED ARTICLE (DESTAQUE) */}
      <section className="py-10 bg-[#000604] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            onClick={() => onNavigatePage('blog-post')}
            className="group rounded-[32px] bg-[#1A1C1A] border border-[#3B4B35]/20 hover:border-[#0DF205]/40 overflow-hidden transition-all duration-300 shadow-2xl cursor-pointer"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px] items-stretch">
              
              {/* Left Column: Visual AI Banner */}
              <div className="lg:col-span-7 relative overflow-hidden min-h-[300px] lg:min-h-full flex items-center justify-center bg-black">
                <img
                  src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80"
                  alt="IA Generativa para Produtos"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-75"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#1A1C1A]/40 to-[#1A1C1A] hidden lg:block" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1C1A] via-transparent to-transparent lg:hidden" />

                {/* Cyber AI Sphere Graphic Overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-32 h-32 sm:w-44 sm:h-44 rounded-full border border-[#0DF205]/40 bg-[#000604]/60 backdrop-blur-md flex flex-col items-center justify-center shadow-[0_0_50px_rgba(13,242,5,0.25)] group-hover:scale-110 transition-transform duration-500">
                    <span className="text-3xl sm:text-5xl font-black text-white tracking-widest">
                      AI
                    </span>
                    <span className="text-[10px] text-[#0DF205] uppercase tracking-wider font-bold mt-1">
                      Generative
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Article Details */}
              <div className="lg:col-span-5 p-8 sm:p-12 lg:p-14 flex flex-col justify-between space-y-6">
                
                <div className="space-y-4">
                  {/* Badges */}
                  <div className="flex items-center gap-3">
                    <div className="px-3 py-1 bg-[#00FF00]/10 border border-[#00FF00]/30 rounded-xl text-[#00FF00] text-[10px] font-bold uppercase tracking-widest">
                      DESTAQUE
                    </div>
                    <div className="text-[#B9CCAF] text-[10px] font-bold uppercase tracking-wider">
                      INTELIGÊNCIA ARTIFICIAL
                    </div>
                  </div>

                  {/* Title */}
                  <h2 className="text-2xl sm:text-4xl font-bold text-[#E3E3DF] group-hover:text-[#0DF205] transition-colors leading-[1.18] tracking-tight">
                    As melhores ferramentas de IA para imagens de produtos
                  </h2>

                  {/* Excerpt */}
                  <p className="text-sm sm:text-base text-[#B9CCAF] font-normal leading-relaxed opacity-90">
                    Plataformas de IA generativa que estão definindo o novo padrão visual para e-commerces de alta conversão em 2025.
                  </p>
                </div>

                {/* Author & Action */}
                <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-[#292A28] border border-[#3B4B35]/40 flex items-center justify-center text-xs font-bold text-[#0DF205]">
                      SC
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#E3E3DF]">
                        Stella Correia
                      </div>
                      <div className="text-[10px] font-bold text-[#84967C] uppercase tracking-wider">
                        26 DEZ 2025 • 8 MIN READ
                      </div>
                    </div>
                  </div>

                  <div className="w-11 h-11 rounded-xl border border-[#3B4B35]/40 flex items-center justify-center text-[#E3E3DF] group-hover:bg-[#0DF205] group-hover:text-[#013A00] group-hover:border-[#0DF205] transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

              </div>

            </div>
          </motion.div>

        </div>
      </section>

      {/* 3. ARTICLES GRID & WHITEPAPER CARD */}
      <section className="py-12 bg-[#000604]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Render Standard Filtered Articles */}
            {filteredArticles.map((article, idx) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                onClick={() => onNavigatePage('blog-post')}
                className="group rounded-3xl bg-[#1A1C1A] border border-[#3B4B35]/15 hover:border-[#0DF205]/40 overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-xl cursor-pointer"
              >
                <div>
                  {/* Image Container */}
                  <div className="relative h-60 overflow-hidden bg-black/60">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A1C1A] via-transparent to-transparent" />
                    
                    {/* Badge */}
                    <div className="absolute top-5 left-5 px-3 py-1 bg-[#0D0F0D]/80 backdrop-blur-md rounded border border-white/10 text-[#00FF00] text-[10px] font-bold uppercase tracking-wider">
                      {article.category}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-7 sm:p-8 space-y-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-[#E3E3DF] group-hover:text-[#0DF205] transition-colors leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-sm text-[#B9CCAF] leading-relaxed opacity-80 line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                {/* Footer Link */}
                <div className="p-7 sm:p-8 pt-0">
                  <div className="pt-5 border-t border-[#3B4B35]/20 flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#84967C]">
                      {article.date}
                    </span>
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#00FF00] group-hover:underline">
                      <span>LER MAIS</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}

            {/* Special Whitepaper Card (Guia de Performance Sintética) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="rounded-3xl bg-[#00FF00] text-[#000604] p-8 sm:p-10 flex flex-col justify-between shadow-[0_0_30px_rgba(0,255,0,0.2)] relative overflow-hidden group"
            >
              <div className="space-y-6">
                {/* Icon Box */}
                <div className="w-14 h-14 rounded-2xl bg-black flex items-center justify-center text-[#00FF00] shadow-md group-hover:scale-105 transition-transform">
                  <Zap className="w-6 h-6 fill-[#00FF00]" />
                </div>

                {/* Title */}
                <h3 className="text-2xl sm:text-3xl font-bold text-black leading-tight tracking-tight">
                  Guia de <br />
                  Performance <br />
                  Sintética
                </h3>

                {/* Description */}
                <p className="text-sm text-black/80 font-normal leading-relaxed">
                  O framework definitivo para escalar campanhas de mídia paga usando algoritmos preditivos de alta fidelidade em 2026.
                </p>
              </div>

              {/* Action Button */}
              <div className="pt-8">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenAuditModal();
                  }}
                  className="w-full py-4 bg-black text-[#00FF00] hover:bg-[#111] font-bold text-xs uppercase tracking-[2px] rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg hover:scale-[1.02] cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>BAIXAR WHITEPAPER</span>
                </button>
              </div>
            </motion.div>

          </div>

          {/* Load More Insights Button */}
          <div className="pt-8 flex flex-col items-center justify-center space-y-4">
            <div className="w-full h-px bg-white/10" />
            
            <button
              onClick={() => setShowMore(!showMore)}
              className="group flex flex-col items-center gap-3 pt-6 cursor-pointer"
            >
              <span className="text-xs font-bold uppercase tracking-[3.3px] text-[#B9CCAF] group-hover:text-[#0DF205] transition-colors">
                {showMore ? 'MOSTRAR MENOS INSIGHTS' : 'CARREGAR MAIS INSIGHTS'}
              </span>
              
              <div className="w-14 h-14 rounded-xl border-2 border-[#3B4B35]/30 group-hover:border-[#0DF205] group-hover:bg-[#0DF205]/10 flex items-center justify-center text-[#00FF00] transition-all shadow-sm">
                <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${showMore ? 'rotate-180' : ''}`} />
              </div>
            </button>
          </div>

          {/* 4. RADAR DIGITAL NEWSLETTER */}
          <div className="pt-10">
            <RadarNewsletter />
          </div>

        </div>
      </section>
    </div>
  );
};
