import React, { useState, useEffect } from 'react'; // <-- useEffect adicionado
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, ArrowRight, ArrowUpRight, Zap, ChevronDown, 
  Calendar, Clock, Sparkles, Layers, Bot, TrendingUp, Download 
} from 'lucide-react';
import { PageRoute } from './Navbar';
import { RadarNewsletter } from './RadarNewsletter';

// 1. IMPORTANDO O CLIENTE DO SANITY (ajuste o caminho se necessário)
import { client } from '../lib/sanity'; 

interface BlogPageProps {
  onOpenAuditModal: () => void;
  onNavigatePage: (page: PageRoute) => void;
}

type BlogCategory = 'TODOS' | 'CRM' | 'MÍDIA PAGA' | 'SEO' | 'SOCIAL' | 'DESIGN THINKING';

// 2. ATUALIZANDO A INTERFACE PARA RECEBER OS DADOS DO SANITY
interface ArticleItem {
  id: string; // Vai receber o slug.current
  category: string;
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
  
  // 3. ESTADOS PARA OS POSTS DO SANITY
  const [posts, setPosts] = useState<ArticleItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const categories: BlogCategory[] = [
    'TODOS', 'CRM', 'MÍDIA PAGA', 'SEO', 'SOCIAL', 'DESIGN THINKING',
  ];

  // 4. EFEITO PARA BUSCAR OS DADOS NO SANITY
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        // Query GROQ: Busca posts, ordena do mais novo pro mais velho
        const query = `*[_type == "post"] | order(publishedAt desc) {
          "id": slug.current,
          title,
          "excerpt": pt::text(body)[0..120] + "...", // Pega o início do texto se não tiver campo de resumo
          "category": coalesce(categories[0]->title, "GERAL"), // Pega o nome da primeira categoria
          "date": publishedAt,
          "image": mainImage.asset->url,
          "authorName": author->name
        }`;

        const data = await client.fetch(query);

        // Formata os dados recebidos para o padrão do seu layout
        const formattedPosts = data.map((post: any) => {
          // Formata data para "18 DEZ 2025"
          const dateObj = post.date ? new Date(post.date) : new Date();
          const formattedDate = dateObj.toLocaleDateString('pt-BR', {
            day: '2-digit', month: 'short', year: 'numeric'
          }).replace(/ de /g, ' ').replace('.', '').toUpperCase();

          // Pega iniciais do autor (ex: "Stella Correia" -> "SC")
          const authorName = post.authorName || 'Redação';
          const initials = authorName.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase();

          return {
            id: post.id,
            category: post.category.toUpperCase(),
            categoryTag: post.category.toUpperCase(),
            title: post.title,
            excerpt: post.excerpt || post.title,
            date: formattedDate,
            readTime: '5 min', // Pode ser dinâmico depois
            image: post.image || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80', // Imagem de fallback
            author: {
              name: authorName,
              initials: initials
            }
          };
        });

        setPosts(formattedPosts);
      } catch (error) {
        console.error("Erro ao buscar posts no Sanity:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, []);

  // 5. SEPARANDO O DESTAQUE (Post 1) DOS DEMAIS (Grid)
  const featuredPost = posts.length > 0 ? posts[0] : null;
  const gridPosts = posts.length > 1 ? posts.slice(1) : [];

  // Lógica de "Carregar Mais" e Filtros aplicada aos posts do grid
  const visibleGridPosts = showMore ? gridPosts : gridPosts.slice(0, 5); // Mostra 5 inicialmente, ou todos se showMore for true

  const filteredArticles = visibleGridPosts.filter((art) => {
    const matchesSearch =
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      activeCategory === 'TODOS' ||
      art.category === activeCategory ||
      (activeCategory === 'SEO' && art.category === 'GESTÃO'); // Sua regra de negócio mantida

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="w-full flex flex-col bg-[#000604] text-white font-familjen min-h-screen">
      {/* 1. HERO SECTION (Mantido intacto) */}
      <section className="relative pt-32 pb-16 lg:pt-36 lg:pb-20 overflow-hidden bg-gradient-to-b from-[#000604] via-[#000604] to-[#0D0F0D]">
        {/* Radial Glows */}
        <div aria-hidden="true" className="pointer-events-none absolute top-[-50px] right-[-50px] w-[650px] h-[650px] bg-[#0DF205]/10 rounded-full blur-[180px]" />
        <div aria-hidden="true" className="pointer-events-none absolute top-[200px] left-[-150px] w-[500px] h-[500px] bg-[#26D3AB]/10 rounded-full blur-[160px]" />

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

            {/* Category Filter Pills */}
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

      {/* Loading State simples */}
      {isLoading && (
        <div className="py-20 text-center text-[#0DF205] text-sm tracking-widest uppercase font-bold">
          Carregando insights...
        </div>
      )}

      {/* 2. FEATURED ARTICLE (DESTAQUE) - AGORA DINÂMICO! */}
      {!isLoading && featuredPost && (
        <section className="py-10 bg-[#000604] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              onClick={() => onNavigatePage('blog-post')} // Aqui no futuro você passará o ID: onClick={() => onNavigatePost(featuredPost.id)}
              className="group rounded-[32px] bg-[#1A1C1A] border border-[#3B4B35]/20 hover:border-[#0DF205]/40 overflow-hidden transition-all duration-300 shadow-2xl cursor-pointer"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px] items-stretch">
                
                {/* Left Column: Visual Banner */}
                <div className="lg:col-span-7 relative overflow-hidden min-h-[300px] lg:min-h-full flex items-center justify-center bg-black">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-75"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#1A1C1A]/40 to-[#1A1C1A] hidden lg:block" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1C1A] via-transparent to-transparent lg:hidden" />
                </div>

                {/* Right Column: Article Details */}
                <div className="lg:col-span-5 p-8 sm:p-12 lg:p-14 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="px-3 py-1 bg-[#00FF00]/10 border border-[#00FF00]/30 rounded-xl text-[#00FF00] text-[10px] font-bold uppercase tracking-widest">
                        DESTAQUE
                      </div>
                      <div className="text-[#B9CCAF] text-[10px] font-bold uppercase tracking-wider">
                        {featuredPost.category}
                      </div>
                    </div>

                    <h2 className="text-2xl sm:text-4xl font-bold text-[#E3E3DF] group-hover:text-[#0DF205] transition-colors leading-[1.18] tracking-tight">
                      {featuredPost.title}
                    </h2>

                    <p className="text-sm sm:text-base text-[#B9CCAF] font-normal leading-relaxed opacity-90">
                      {featuredPost.excerpt}
                    </p>
                  </div>

                  {/* Author & Action */}
                  <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-[#292A28] border border-[#3B4B35]/40 flex items-center justify-center text-xs font-bold text-[#0DF205]">
                        {featuredPost.author?.initials}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-[#E3E3DF]">
                          {featuredPost.author?.name}
                        </div>
                        <div className="text-[10px] font-bold text-[#84967C] uppercase tracking-wider">
                          {featuredPost.date} • {featuredPost.readTime} READ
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
      )}

      {/* 3. ARTICLES GRID & WHITEPAPER CARD */}
      {!isLoading && (
        <section className="py-12 bg-[#000604]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              
              {/* Render Filtered Articles Dinâmicos */}
              {filteredArticles.map((article, idx) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  onClick={() => onNavigatePage('blog-post')} // futuramente passar o ID do post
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

              {/* Special Whitepaper Card (Mantido fixo no grid) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="rounded-3xl bg-[#00FF00] text-[#000604] p-8 sm:p-10 flex flex-col justify-between shadow-[0_0_30px_rgba(0,255,0,0.2)] relative overflow-hidden group"
              >
                <div className="space-y-6">
                  <div className="w-14 h-14 rounded-2xl bg-black flex items-center justify-center text-[#00FF00] shadow-md group-hover:scale-105 transition-transform">
                    <Zap className="w-6 h-6 fill-[#00FF00]" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-black leading-tight tracking-tight">
                    Guia de <br /> Performance <br /> Sintética
                  </h3>
                  <p className="text-sm text-black/80 font-normal leading-relaxed">
                    O framework definitivo para escalar campanhas de mídia paga usando algoritmos preditivos de alta fidelidade em 2026.
                  </p>
                </div>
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
            {gridPosts.length > 5 && (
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
            )}

            {/* 4. RADAR DIGITAL NEWSLETTER */}
            <div className="pt-10">
              <RadarNewsletter />
            </div>

          </div>
        </section>
      )}
    </div>
  );
};
