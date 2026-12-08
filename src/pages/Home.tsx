import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  Code, 
  Zap, 
  ShieldCheck, 
  Layers, 
  CheckCircle2, 
  Star, 
  HelpCircle, 
  Cpu, 
  Smartphone, 
  Globe2, 
  MessageSquare,
  ChevronRight,
  Play
} from 'lucide-react';
import { site } from '../site';

export default function Home() {
  return (
    <main data-ab-id="home" className="bg-brand text-brand-contrast overflow-hidden">
      {/* 1. Hero Transforme suas ideias em presença digital */}
      <section
        className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-36"
        data-ab-id="home-hero"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-br from-brand via-brand to-surface/80"
        />
        <div
          aria-hidden="true"
          className="absolute top-1/4 -right-32 -z-10 size-[32rem] rounded-full bg-accent/20 blur-3xl animate-pulse"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-20 -left-20 -z-10 size-[28rem] rounded-full bg-white/5 blur-3xl"
        />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Texto do Hero */}
            <div className="flex flex-col items-start gap-6 lg:col-span-7">
              <div
                className="inline-flex items-center gap-2 rounded-full bg-surface/80 px-4 py-1.5 text-sm font-medium text-accent ring-1 ring-accent/30 backdrop-blur-md"
                data-ab-id="home-hero-selo"
              >
                <Sparkles aria-hidden="true" className="size-4" />
                <span>IA de Nova Geração para o Mercado Brasileiro</span>
              </div>

              <h1
                className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-[1.1]"
                data-ab-id="home-hero-title"
              >
                Transforme suas <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-white">ideias em presença digital</span> de alto impacto
              </h1>

              <p 
                className="max-w-2xl text-lg text-slate-300 sm:text-xl leading-relaxed" 
                data-ab-id="home-hero-text"
              >
                O <strong className="text-white\">AND  Builder</strong> cria sites profissionais e sistemas completos guiados por Inteligência Artificial em minutos. Design impecável, máxima conversão e velocidade extrema.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2" data-ab-id="home-hero-actions">
                <Link
                  to="/contato"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-7 py-4 text-base font-semibold text-brand transition-all hover:bg-accent/90 hover:scale-[1.02] shadow-lg shadow-accent/25"
                  data-ab-id="home-hero-btn-orcamento"
                >
                  <span>Solicitar Orçamento</span>
                  <ArrowRight aria-hidden="true" className="size-5" />
                </Link>

                <Link
                  to="/servicos"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-7 py-4 text-base font-semibold text-white ring-1 ring-white/20 transition-all hover:bg-white/15 backdrop-blur-md"
                  data-ab-id="home-hero-btn-servicos"
                >
                  <span>Conhecer Serviços</span>
                  <ChevronRight aria-hidden="true" className="size-5" />
                </Link>
              </div>

              <div className="flex items-center gap-6 pt-4 text-sm text-slate-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 aria-hidden="true" className="size-4 text-accent" />
                  <span>Sem código necessário</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 aria-hidden="true" className="size-4 text-accent" />
                  <span>Pronto em minutos</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 aria-hidden="true" className="size-4 text-accent" />
                  <span>SEO Otimizado</span>
                </div>
              </div>
            </div>

            {/* Elemento Visual / Demonstração 3D mockup */}
            <div className="lg:col-span-5">
              <div 
                className="relative rounded-2xl bg-gradient-to-br from-surface to-brand p-6 ring-1 ring-white/10 shadow-2xl backdrop-blur-xl"
                data-ab-id="home-hero-mockup"
              >
                <div className="absolute -top-3 -right-3 rounded-full bg-accent px-3 py-1 text-xs font-bold text-brand uppercase tracking-wider shadow-lg">
                  IA Ativa
                </div>

                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="size-3 rounded-full bg-rose-500 inline-block" />
                    <span className="size-3 rounded-full bg-amber-500 inline-block" />
                    <span className="size-3 rounded-full bg-emerald-500 inline-block" />
                  </div>
                  <span className="text-xs font-mono text-slate-400">and-builder.ai/gerador</span>
                </div>

                <div className="space-y-4">
                  <div className="rounded-xl bg-brand/60 p-4 border border-white/5">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="rounded-lg bg-accent/10 p-2 text-accent">
                        <Cpu className="size-5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white">Gerando Estrutura Completa</div>
                        <div className="text-xs text-slate-400">Analisando segmento e paleta...</div>
                      </div>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                      <div className="bg-gradient-to-r from-accent to-emerald-400 h-full w-[94%] animate-pulse" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-lg bg-white/5 p-3 text-center border border-white/5">
                      <div className="text-2xl font-bold text-accent font-display">99/100</div>
                      <div className="text-xs text-slate-400">Performance Google</div>
                    </div>
                    <div className="rounded-lg bg-white/5 p-3 text-center border border-white/5">
                      <div className="text-2xl font-bold text-emerald-400 font-display">0.8s</div>
                      <div className="text-xs text-slate-400">Tempo de Carregamento</div>
                    </div>
                  </div>

                  <div className="rounded-lg bg-accent/10 p-3 text-xs text-accent flex items-center gap-2 border border-accent/20">
                    <Sparkles className="size-4 shrink-0" />
                    <span>Deploy automático concluído com sucesso em nuvem global.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Demonstração animada da plataforma */}
      <section 
        className="py-20 bg-surface/50 border-y border-white/5 relative"
        data-ab-id="home-demo-secao"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-2 block">Tecnologia Interativa</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">Veja o AND  Builder em Ação</h2>
            <p className="text-slate-300">
              Nossa plataforma interpreta seu briefing em linguagem natural e constrói páginas responsivas, códigos limpos e integrações prontas para vender.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-2xl bg-brand p-8 border border-white/10 hover:border-accent/50 transition-all group">
              <div className="size-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <MessageSquare className="size-6" />
              </div>
              <h3 className="font-display text-xl font-bold mb-3">1. Briefing Inteligente</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Você conversa com nossa IA ou preenche dados simples sobre seu negócio, objetivos e público-alvo.
              </p>
            </div>

            <div className="rounded-2xl bg-brand p-8 border border-white/10 hover:border-accent/50 transition-all group">
              <div className="size-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Cpu className="size-6" />
              </div>
              <h3 className="font-display text-xl font-bold mb-3">2. IA Cria & Otimiza</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                O motor gera layout em React/Tailwind, copywriting persuasivo, paleta de cores e imagens alinhadas.
              </p>
            </div>

            <div className="rounded-2xl bg-brand p-8 border border-white/10 hover:border-accent/50 transition-all group">
              <div className="size-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Globe2 className="size-6" />
              </div>
              <h3 className="font-display text-xl font-bold mb-3">3. No Ar & Vendendo</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Seu site é publicado instantaneamente com SSL grátis, domínio personalizado e painel pronto.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Métricas de impacto e velocidade */}
      <section className="py-20 bg-brand relative overflow-hidden" data-ab-id="home-metricas">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-surface to-brand p-8 sm:p-12 border border-white/10 shadow-2xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="font-display text-4xl sm:text-5xl font-extrabold text-accent mb-2">+500</div>
                <div className="text-sm text-slate-300">Sites e Sistemas Criados</div>
              </div>
              <div>
                <div className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-2">99.9%</div>
                <div className="text-sm text-slate-300">Uptime Garantido</div>
              </div>
              <div>
                <div className="font-display text-4xl sm:text-5xl font-extrabold text-emerald-400 mb-2">3x</div>
                <div className="text-sm text-slate-300">Mais Conversões em Média</div>
              </div>
              <div>
                <div className="font-display text-4xl sm:text-5xl font-extrabold text-accent mb-2">10 min</div>
                <div className="text-sm text-slate-300">Da Ideia ao Site Publicado</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Nossos serviços especializados */}
      <section className="py-20 bg-surface/30" data-ab-id="home-servicos">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-2 block">Nossos Pilares</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold">Serviços Especializados para o Seu Negócio</h2>
            </div>
            <Link 
              to="/servicos" 
              className="mt-4 md:mt-0 inline-flex items-center gap-2 text-accent font-semibold hover:underline"
            >
              <span>Ver todos os 7 serviços</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-2xl bg-brand p-8 border border-white/10 flex flex-col justify-between hover:border-accent/40 transition-all">
              <div>
                <div className="size-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-6">
                  <Code className="size-6" />
                </div>
                <h3 className="font-display text-xl font-bold mb-3">Desenvolvimento com IA</h3>
                <p className="text-slate-300 text-sm mb-6">
                  Criação de páginas web completas e estruturadas em React e Tailwind com rapidez e precisão cirúrgica.
                </p>
              </div>
              <Link to="/servicos" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
                <span>Saiba mais</span>
                <ChevronRight className="size-4" />
              </Link>
            </div>

            <div className="rounded-2xl bg-brand p-8 border border-white/10 flex flex-col justify-between hover:border-accent/40 transition-all">
              <div>
                <div className="size-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-6">
                  <Zap className="size-6" />
                </div>
                <h3 className="font-display text-xl font-bold mb-3">Otimização SEO & Performance</h3>
                <p className="text-slate-300 text-sm mb-6">
                  Garantia de pontuação máxima no Google PageSpeed, carregamento instantâneo e ranqueamento orgânico.
                </p>
              </div>
              <Link to="/servicos" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
                <span>Saiba mais</span>
                <ChevronRight className="size-4" />
              </Link>
            </div>

            <div className="rounded-2xl bg-brand p-8 border border-white/10 flex flex-col justify-between hover:border-accent/40 transition-all">
              <div>
                <div className="size-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-6">
                  <Smartphone className="size-6" />
                </div>
                <h3 className="font-display text-xl font-bold mb-3">Design Responsivo & UX</h3>
                <p className="text-slate-300 text-sm mb-6">
                  Interfaces fluidas que encantam no celular, tablet e computador, com foco total na conversão do visitante.
                </p>
              </div>
              <Link to="/servicos" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
                <span>Saiba mais</span>
                <ChevronRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Depoimentos de clientes satisfeitos */}
      <section className="py-20 bg-brand" data-ab-id="home-depoimentos">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-2 block">Prova Social</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">O Que Nossos Clientes Dizem</h2>
            <p className="text-slate-300">Empresas e empreendedores que transformaram seus resultados digitais com o AND  Builder.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-2xl bg-surface/60 p-8 border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm italic mb-6 leading-relaxed">
                  "Conseguimos colocar nosso e-commerce e páginas de captura no ar em menos de um dia. A conversão subiu 180% na primeira semana. Incrível!"
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="size-10 rounded-full bg-accent text-brand font-bold flex items-center justify-center">
                  RC
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">Renato Cavalcanti</div>
                  <div className="text-xs text-slate-400">Diretor de Marketing, TechVenda</div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-surface/60 p-8 border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm italic mb-6 leading-relaxed">
                  "O suporte e a agilidade do AND  Builder superaram todas as expectativas. O site carrega instantaneamente e o visual é de agência premium."
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="size-10 rounded-full bg-accent text-brand font-bold flex items-center justify-center">
                  AM
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">Amanda Mendes</div>
                  <div className="text-xs text-slate-400">Fundadora, Studio Criativo AM</div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-surface/60 p-8 border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm italic mb-6 leading-relaxed">
                  "Não entendo de programação, mas com o AND  Builder consegui gerenciar e atualizar minha plataforma inteira sem complicações. Recomendo muito!"
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="size-10 rounded-full bg-accent text-brand font-bold flex items-center justify-center">
                  LS
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">Lucas Silveira</div>
                  <div className="text-xs text-slate-400">CEO, Soluções Imobiliárias</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Perguntas frequentes */}
      <section className="py-20 bg-surface/40" data-ab-id="home-faq">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-2 block">Dúvidas Comuns</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">Perguntas Frequentes</h2>
            <p className="text-slate-300">Tudo o que você precisa saber sobre a criação do seu site com o AND  Builder.</p>
          </div>

          <div className="space-y-4">
            <details className="group rounded-2xl bg-brand p-6 border border-white/10">
              <summary className="flex cursor-pointer items-center justify-between font-display text-lg font-semibold text-white">
                <span>Quanto tempo leva para o meu site ficar pronto?</span>
                <span className="transition group-open:rotate-180">
                  <ChevronRight className="size-5 text-accent" />
                </span>
              </summary>
              <p className="mt-4 text-slate-300 text-sm leading-relaxed">
                Com o motor de inteligência artificial do AND  Builder, sua estrutura principal e páginas essenciais são geradas em minutos. Ajustes finais e publicação ocorrem no mesmo dia.
              </p>
            </details>

            <details className="group rounded-2xl bg-brand p-6 border border-white/10">
              <summary className="flex cursor-pointer items-center justify-between font-display text-lg font-semibold text-white">
                <span>Preciso saber programar para usar a plataforma?</span>
                <span className="transition group-open:rotate-180">
                  <ChevronRight className="size-5 text-accent" />
                </span>
              </summary>
              <p className="mt-4 text-slate-300 text-sm leading-relaxed">
                Zero conhecimento técnico é necessário. Nossa IA e os painéis intuitivos guiam você do briefing até a publicação sem escrever uma linha de código.
              </p>
            </details>

            <details className="group rounded-2xl bg-brand p-6 border border-white/10">
              <summary className="flex cursor-pointer items-center justify-between font-display text-lg font-semibold text-white">
                <span>Posso usar meu próprio domínio?</span>
                <span className="transition group-open:rotate-180">
                  <ChevronRight className="size-5 text-accent" />
                </span>
              </summary>
              <p className="mt-4 text-slate-300 text-sm leading-relaxed">
                Sim! Todos os sites criados pelo AND  Builder permitem a conexão com seu domínio personalizado (ex: www.suaempresa.com.br) com certificado SSL gratuito incluso.
              </p>
            </details>

            <details className="group rounded-2xl bg-brand p-6 border border-white/10">
              <summary className="flex cursor-pointer items-center justify-between font-display text-lg font-semibold text-white">
                <span>Como funciona o suporte técnico?</span>
                <span className="transition group-open:rotate-180">
                  <ChevronRight className="size-5 text-accent" />
                </span>
              </summary>
              <p className="mt-4 text-slate-300 text-sm leading-relaxed">
                Oferecemos suporte direto via WhatsApp ({site.contact.whatsapp}) e e-mail ({site.contact.email}) com nossa equipe especializada no Brasil.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* 7. Chamada final para ação */}
      <section className="py-24 bg-gradient-to-br from-brand via-surface to-brand relative overflow-hidden text-center" data-ab-id="home-cta-final">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent/15 via-transparent to-transparent -z-10" />
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold mb-6 tracking-tight">
            Pronto para revolucionar sua <span className="text-accent">presença digital</span>?
          </h2>
          <p className="text-lg text-slate-300 mb-10 max-w-2xl mx-auto">
            Junte-se a centenas de empresas que já aceleraram seus negócios com o poder do AND  Builder.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contato"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-4 text-base font-bold text-brand hover:bg-accent/90 transition-all shadow-xl shadow-accent/25 hover:scale-105"
            >
              <span>Fale Conosco no WhatsApp</span>
              <ArrowRight className="size-5" />
            </Link>
            <Link
              to="/servicos"
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-8 py-4 text-base font-semibold text-white hover:bg-white/15 transition-all ring-1 ring-white/20 backdrop-blur-md"
            >
              <span>Ver Nossos Serviços</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
