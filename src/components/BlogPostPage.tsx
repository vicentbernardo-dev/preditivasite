import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ChevronLeft, 
  Share2, 
  Bookmark, 
  Sparkles, 
  Calendar, 
  Clock, 
  ArrowRight, 
  Check, 
  Layers,
  Send,
  Zap,
  Copy
} from 'lucide-react';
import { PageRoute } from './Navbar';
import { RadarNewsletter } from './RadarNewsletter';

interface BlogPostPageProps {
  onOpenAuditModal: () => void;
  onNavigatePage: (page: PageRoute) => void;
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({
  onOpenAuditModal,
  onNavigatePage,
}) => {
  const [copied, setCopied] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [sidebarEmail, setSidebarEmail] = useState('');
  const [sidebarSubscribed, setSidebarSubscribed] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSidebarSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sidebarEmail) return;
    setSidebarSubscribed(true);
  };

  return (
    <div className="w-full flex flex-col bg-[#000604] text-white font-familjen min-h-screen">
      
      {/* 1. TOP NAVIGATION / BREADCRUMB */}
      <div className="bg-[#0D0F0D] border-b border-white/10 pt-28 pb-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <button
            onClick={() => onNavigatePage('blog')}
            className="inline-flex items-center gap-2 text-sm text-[#D9D9D9] hover:text-[#0DF205] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Voltar para o Blog</span>
          </button>
          
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 bg-[#0DF205]/10 border border-[#0DF205]/30 rounded text-[#0DF205] text-[10px] font-bold uppercase tracking-wider">
              ARTIFICIAL INTELLIGENCE
            </span>
            <span className="px-2.5 py-1 bg-[#333533]/40 border border-white/10 rounded text-[#B9CCAF] text-[10px] font-bold uppercase tracking-wider">
              8 MIN READ
            </span>
          </div>
        </div>
      </div>

      {/* 2. ARTICLE HEADER SECTION */}
      <section className="relative pt-12 pb-10 bg-[#000604]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Main Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-bold text-[#E3E3DF] tracking-tight leading-[1.14]">
            As melhores ferramentas de inteligência artificial para gerar imagens de produtos de alta performance
          </h1>

          {/* Author & Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-b border-white/10 pb-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#292A28] border border-[#3B4B35]/40 flex items-center justify-center text-sm font-bold text-[#0DF205] shadow-md">
                SC
              </div>
              <div>
                <div className="text-base font-bold text-[#E3E3DF]">
                  Stella Correia
                </div>
                <div className="text-xs text-[#84967C] uppercase tracking-wider font-medium">
                  26 DE DEZEMBRO DE 2025
                </div>
              </div>
            </div>

            {/* Social Share & Action Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyLink}
                className="p-2.5 rounded-lg bg-[#111815] border border-white/10 hover:border-[#0DF205] text-[#D9D9D9] hover:text-[#0DF205] transition-all flex items-center gap-1.5 text-xs cursor-pointer"
                title="Copiar Link"
              >
                {copied ? <Check className="w-4 h-4 text-[#0DF205]" /> : <Copy className="w-4 h-4" />}
                <span className="hidden sm:inline">{copied ? 'Copiado!' : 'Copiar'}</span>
              </button>

              <button
                onClick={() => setBookmarked(!bookmarked)}
                className={`p-2.5 rounded-lg bg-[#111815] border transition-all cursor-pointer ${
                  bookmarked ? 'border-[#0DF205] text-[#0DF205]' : 'border-white/10 text-[#D9D9D9] hover:border-[#0DF205] hover:text-[#0DF205]'
                }`}
                title="Salvar artigo"
              >
                <Bookmark className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: 'As melhores ferramentas de IA para imagens de produtos',
                      url: window.location.href,
                    });
                  } else {
                    handleCopyLink();
                  }
                }}
                className="p-2.5 rounded-lg bg-[#111815] border border-white/10 hover:border-[#0DF205] text-[#D9D9D9] hover:text-[#0DF205] transition-all cursor-pointer"
                title="Compartilhar"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Featured Image Banner */}
          <div className="relative rounded-3xl overflow-hidden border border-[#3B4B35]/30 shadow-2xl bg-black h-72 sm:h-96 lg:h-[440px] flex items-center justify-center group">
            <img
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=80"
              alt="IA para Imagens de Produtos"
              className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#000604] via-transparent to-transparent opacity-60" />
            
            {/* Center Neon AI Orb Graphic */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-36 h-36 sm:w-48 sm:h-48 rounded-full border-2 border-[#0DF205]/40 bg-[#000604]/70 backdrop-blur-md flex flex-col items-center justify-center shadow-[0_0_60px_rgba(13,242,5,0.3)]">
                <span className="text-4xl sm:text-6xl font-black text-white tracking-widest">
                  AI
                </span>
                <span className="text-xs text-[#0DF205] uppercase tracking-widest font-bold mt-1">
                  Product Lab
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. ARTICLE CONTENT & SIDEBAR */}
      <section className="py-12 bg-[#000604]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* MAIN ARTICLE BODY (8 COLS) */}
            <div className="lg:col-span-8 space-y-10 text-[#E3E3DF]">
              
              {/* Lead Paragraph */}
              <p className="text-lg sm:text-xl text-[#E3E3DF] font-medium leading-relaxed">
                No cenário hiper-competitivo do e-commerce moderno, a imagem não é apenas um complemento — é a interface principal de conversão. O surgimento de modelos de difusão especializados transformou radicalmente como marcas de alta performance escalam seu conteúdo visual.
              </p>

              {/* Section 1 */}
              <div className="space-y-5">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#E3E3DF] tracking-tight">
                  1. Midjourney v6.1: O Padrão Ouro Editorial
                </h2>
                
                <p className="text-base sm:text-lg text-[#B9CCAF] leading-relaxed">
                  O Midjourney continua sendo a ferramenta preferida para diretores de arte. Sua capacidade de renderizar texturas complexas — como o brilho de frascos de vidro ou a trama de tecidos técnicos — é inigualável. Para imagens de produtos, o uso de <em>lighting prompts</em> específicos permite simular estúdios profissionais com custo zero.
                </p>

                {/* Quote Box */}
                <div className="p-6 sm:p-8 rounded-2xl bg-[#111815] border-l-4 border-[#0DF205] shadow-xl space-y-3">
                  <p className="text-base sm:text-lg text-[#E3E3DF] italic leading-relaxed">
                    "A IA não substitui o fotógrafo, ela expande o laboratório criativo. Onde antes levávamos 3 dias para um setup de luz, hoje iteramos 50 variações em 5 minutos."
                  </p>
                </div>
              </div>

              {/* Section 2 */}
              <div className="space-y-5">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#E3E3DF] tracking-tight">
                  2. Flair.ai: Especialização em Workflow de E-commerce
                </h2>
                
                <p className="text-base sm:text-lg text-[#B9CCAF] leading-relaxed">
                  Diferente de modelos generalistas, o Flair foi construído especificamente para o varejo. Ele permite o upload de um produto real e utiliza ControlNet para manter a integridade da marca enquanto reconstrói o ambiente ao redor com precisão cirúrgica.
                </p>

                {/* Prompt Comparison Visual Boxes */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-6 rounded-2xl bg-[#111815] border border-white/10 flex flex-col justify-between space-y-6">
                    <div className="w-16 h-16 rounded-xl bg-[#000604] border border-[#0DF205]/40 flex flex-col items-center justify-center">
                      <span className="text-[10px] text-[#0DF205] font-bold">SAFE</span>
                      <span className="text-xl font-black text-white">1</span>
                      <span className="text-[9px] text-[#84967C]">WORK</span>
                    </div>
                    <div className="text-xs font-mono text-[#0DF205] uppercase tracking-wider">
                      PROMPT: TECH-MINIMALISM
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-[#111815] border border-white/10 flex flex-col justify-between space-y-6">
                    <div className="h-16 rounded-xl bg-[#000604] border border-[#3B4B35]/40 flex items-center justify-center px-4">
                      <span className="text-xs text-[#B9CCAF] font-mono">Render Matrix 4K</span>
                    </div>
                    <div className="text-xs font-mono text-[#0DF205] uppercase tracking-wider">
                      PROMPT: LIQUID MERCURY FLOW
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 3 */}
              <div className="space-y-5">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#E3E3DF] tracking-tight">
                  3. Adobe Firefly e a Generative Fill Integration
                </h2>
                
                <p className="text-base sm:text-lg text-[#B9CCAF] leading-relaxed">
                  O Firefly brilha na pós-produção. A capacidade de expandir cenários (outpainting) mantendo a consistência de iluminação permite que uma única foto de estúdio seja adaptada para dezenas de formatos, do banner do site ao post do Instagram Stories, sem perda de qualidade.
                </p>

                <p className="text-base sm:text-lg text-[#B9CCAF] leading-relaxed">
                  A escolha da ferramenta depende do seu estágio de maturidade digital. Se você busca exploração estética, vá de Midjourney. Se precisa de escala industrial para catálogos, o Flair.ai é o seu melhor aliado.
                </p>
              </div>

              {/* Tags Section */}
              <div className="pt-8 border-t border-white/10 flex flex-wrap gap-2">
                {['#IA', '#Ecommerce', '#MarketingDigital', '#Midjourney', '#VisualContent'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-lg bg-[#111815] border border-white/10 text-xs font-bold text-[#0DF205] hover:bg-[#0DF205]/10 cursor-pointer transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>

            </div>

            {/* SIDEBAR (4 COLS) */}
            <div className="lg:col-span-4 space-y-8 sticky top-28">
              
              {/* ARTIGOS RELACIONADOS */}
              <div className="p-6 sm:p-7 rounded-3xl bg-[#111815] border border-[#3B4B35]/20 space-y-6 shadow-xl">
                <div className="text-xs font-bold uppercase tracking-[2px] text-[#0DF205] border-b border-white/10 pb-3">
                  ARTIGOS RELACIONADOS
                </div>

                <div className="space-y-6">
                  {/* Related 1 */}
                  <div 
                    onClick={() => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="group cursor-pointer space-y-3"
                  >
                    <div className="h-36 rounded-xl overflow-hidden bg-black relative">
                      <img
                        src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80"
                        alt="CRM preditivo B2B"
                        className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-2 left-2 px-2 py-0.5 bg-[#0D0F0D]/80 rounded text-[9px] font-bold text-[#0DF205]">
                        CRM
                      </div>
                    </div>
                    <h4 className="text-sm font-bold text-[#E3E3DF] group-hover:text-[#0DF205] transition-colors leading-snug">
                      O impacto do CRM preditivo na retenção de clientes B2B
                    </h4>
                    <div className="text-[10px] text-[#84967C] uppercase tracking-wider font-bold">
                      15 OUT 2025
                    </div>
                  </div>

                  {/* Related 2 */}
                  <div 
                    onClick={() => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="group cursor-pointer space-y-3 pt-4 border-t border-white/5"
                  >
                    <div className="h-36 rounded-xl overflow-hidden bg-black relative">
                      <img
                        src="https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=600&q=80"
                        alt="SEO para busca generativa"
                        className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-2 left-2 px-2 py-0.5 bg-[#0D0F0D]/80 rounded text-[9px] font-bold text-[#0DF205]">
                        SEO
                      </div>
                    </div>
                    <h4 className="text-sm font-bold text-[#E3E3DF] group-hover:text-[#0DF205] transition-colors leading-snug">
                      Estratégias de SEO para a era da busca generativa
                    </h4>
                    <div className="text-[10px] text-[#84967C] uppercase tracking-wider font-bold">
                      02 DEZ 2025
                    </div>
                  </div>
                </div>
              </div>

              {/* NEWSLETTER SIDEBAR WIDGET */}
              <div className="p-6 sm:p-7 rounded-3xl bg-[#0D0F0D] border border-[#0DF205]/30 space-y-4 shadow-xl relative overflow-hidden">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0DF205]">
                  Nossa Newsletter
                </div>
                
                <h4 className="text-sm sm:text-base font-bold text-[#E3E3DF] leading-snug">
                  ASSINE NOSSA CURADORIA DE INTELIGÊNCIA SINTÉTICA.
                </h4>

                {sidebarSubscribed ? (
                  <div className="p-4 bg-[#0DF205]/10 border border-[#0DF205] rounded-xl text-center space-y-1 text-xs text-[#0DF205] font-bold">
                    <span>✓ Inscrição confirmada com sucesso!</span>
                  </div>
                ) : (
                  <form onSubmit={handleSidebarSubscribe} className="space-y-3">
                    <input
                      type="email"
                      required
                      value={sidebarEmail}
                      onChange={(e) => setSidebarEmail(e.target.value)}
                      placeholder="seu@email.com"
                      className="w-full bg-[#1A1C1A] border border-white/10 focus:border-[#0DF205] text-xs text-white placeholder-white/40 py-3 px-3.5 rounded-lg focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="w-full py-3 bg-[#0DF205] hover:bg-[#0be004] text-[#000604] font-bold text-xs uppercase tracking-wider rounded-lg transition-all shadow-[0_0_15px_rgba(13,242,5,0.3)] cursor-pointer"
                    >
                      INSCREVER-SE
                    </button>
                  </form>
                )}
              </div>

            </div>

          </div>

          {/* 4. BOTTOM NEWSLETTER SECTION */}
          <div className="pt-20">
            <RadarNewsletter />
          </div>

        </div>
      </section>

    </div>
  );
};
