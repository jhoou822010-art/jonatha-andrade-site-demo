import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Eye, 
  Sparkles, 
  Smartphone, 
  Laptop, 
  ArrowRight, 
  Layers, 
  CheckCircle, 
  ExternalLink,
  ShieldCheck,
  Zap
} from 'lucide-react';

export default function Demonstracoes() {
  const [activeFilter, setActiveFilter] = useState<'todos' | 'saude' | 'servicos' | 'tecnologia' | 'varejo'>('todos');

  return (
    <main className="bg-surface text-ink" data-ab-id="demo-page">
      {/* Hero da Galeria */}
      <section className="relative overflow-hidden bg-brand py-20 text-white sm:py-24" data-ab-id="demo-hero">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/30 via-brand to-brand" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent/20 px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-200 uppercase ring-1 ring-accent/40" data-ab-id="demo-hero-badge">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Galeria de Experiências Digitais
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl max-w-4xl mx-auto" data-ab-id="demo-hero-title">
            Veja o que podemos criar para elevar a sua marca
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-300 max-w-2xl mx-auto" data-ab-id="demo-hero-text">
            Explore nossos protótipos e modelos conceituais interativos desenvolvidos pelo motor AND  Builder. Cada projeto une rigor estético, velocidade extrema e arquitetura pensada para conversão.
          </p>
          <div className="mt-8 flex justify-center gap-4" data-ab-id="demo-hero-actions">
            <Link
              to="/contato"
              className="inline-flex items-center justify-center rounded-xl bg-accent px-6 py-3.5 text-base font-semibold text-white shadow-soft transition-colors hover:bg-blue-500"
              data-ab-id="demo-hero-cta"
            >
              Pedir Protótipo para meu Segmento
              <ArrowRight className="ml-2 size-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Seção da Galeria com Filtros */}
      <section className="py-16 sm:py-24" data-ab-id="demo-galeria-secao">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Barra de Filtros */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12" data-ab-id="demo-filtros-container">
            <button
              type="button"
              onClick={() => setActiveFilter('todos')}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                activeFilter === 'todos'
                  ? 'bg-brand text-white shadow-soft'
                  : 'bg-white text-muted border border-line hover:bg-black/5 hover:text-ink'
              }`}
              data-ab-id="demo-filtro-todos"
            >
              Todos os Setores
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter('saude')}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                activeFilter === 'saude'
                  ? 'bg-brand text-white shadow-soft'
                  : 'bg-white text-muted border border-line hover:bg-black/5 hover:text-ink'
              }`}
              data-ab-id="demo-filtro-saude"
            >
              Saúde & Clínicas
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter('servicos')}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                activeFilter === 'servicos'
                  ? 'bg-brand text-white shadow-soft'
                  : 'bg-white text-muted border border-line hover:bg-black/5 hover:text-ink'
              }`}
              data-ab-id="demo-filtro-servicos"
            >
              Serviços & Consultorias
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter('tecnologia')}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                activeFilter === 'tecnologia'
                  ? 'bg-brand text-white shadow-soft'
                  : 'bg-white text-muted border border-line hover:bg-black/5 hover:text-ink'
              }`}
              data-ab-id="demo-filtro-tecnologia"
            >
              Tecnologia & SaaS
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter('varejo')}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                activeFilter === 'varejo'
                  ? 'bg-brand text-white shadow-soft'
                  : 'bg-white text-muted border border-line hover:bg-black/5 hover:text-ink'
              }`}
              data-ab-id="demo-filtro-varejo"
            >
              Varejo & E-commerce
            </button>
          </div>

          {/* Grid de Projetos */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3" data-ab-id="demo-projetos-grid">
            {/* Projeto 1: Tecnologia / SaaS */}
            {(activeFilter === 'todos' || activeFilter === 'tecnologia') && (
              <div
                className="group flex flex-col rounded-2xl border border-line bg-white overflow-hidden shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lift"
                data-ab-id="demo-card-1"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-brand/10" data-ab-id="demo-img-wrapper-1">
                  <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-brand/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm shadow-sm" data-ab-id="demo-badge-1">
                    <Sparkles className="size-3 text-accent" />
                    Demonstração Conceitual
                  </span>
                  <img
                    data-ab-id="demo-img-1"
                    src="https://images.unsplash.com/photo-1634084462412-b54873c0a56d?ixid=M3wxMTUyNDI3fDB8MXxzZWFyY2h8NXx8bW9kZXJuJTIwc29mdHdhcmUlMjBkYXNoYm9hcmQlMjByZXNwb25zaXZlJTIwd2Vic2l0ZXxlbnwxfHx8fDE3OTY1NDUxODJ8MA&ixlib=rb-4.1.0&w=1600&q=80&auto=format&fit=crop"
                    alt="Interface moderna de plataforma web com gráficos e métricas de desempenho"
                    width={3840}
                    height={1920}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-muted mb-2">
                      <span className="font-semibold text-accent uppercase">Tecnologia & SaaS</span>
                      <span>PageSpeed 99</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-brand" data-ab-id="demo-title-1">
                      NexusCloud Platform
                    </h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed" data-ab-id="demo-desc-1">
                      Modelo para empresas de software e tecnologia em nuvem, com apresentação modular de recursos, precificação interativa e agendamento de testes guiados.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2 text-xs text-ink/70">
                      <span className="rounded-md bg-surface px-2.5 py-1 border border-line">Modo Escuro & Claro</span>
                      <span className="rounded-md bg-surface px-2.5 py-1 border border-line">Tabela de Preços</span>
                      <span className="rounded-md bg-surface px-2.5 py-1 border border-line">API Docs</span>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-line flex items-center justify-between">
                    <span className="text-xs text-muted">100% Responsivo</span>
                    <Link
                      to="/contato"
                      className="text-sm font-semibold text-accent hover:text-blue-700 inline-flex items-center gap-1"
                      data-ab-id="demo-action-1"
                    >
                      Quero algo parecido
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Projeto 2: Saúde & Clínicas */}
            {(activeFilter === 'todos' || activeFilter === 'saude') && (
              <div
                className="group flex flex-col rounded-2xl border border-line bg-white overflow-hidden shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lift"
                data-ab-id="demo-card-2"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-brand/10" data-ab-id="demo-img-wrapper-2">
                  <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-brand/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm shadow-sm" data-ab-id="demo-badge-2">
                    <Sparkles className="size-3 text-accent" />
                    Demonstração Conceitual
                  </span>
                  <img
                    data-ab-id="demo-img-2"
                    src="https://images.unsplash.com/photo-1758691462353-36b215702253?ixid=M3wxMTUyNDI3fDB8MXxzZWFyY2h8Mnx8bWVkaWNhbCUyMGNsaW5pYyUyMGhlYWx0aGNhcmUlMjB3ZWJzaXRlfGVufDF8fHx8MTc5NjU0NTI2N3ww&ixlib=rb-4.1.0&w=1600&q=80&auto=format&fit=crop"
                    alt="Médico especialista demonstrando diagnósticos em dispositivo digital dentro do consultório moderno"
                    width={3840}
                    height={2160}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-muted mb-2">
                      <span className="font-semibold text-accent uppercase">Saúde & Bem-Estar</span>
                      <span>PageSpeed 98</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-brand" data-ab-id="demo-title-2">
                      Clínica Vitta Integrada
                    </h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed" data-ab-id="demo-desc-2">
                      Portal médico com foco em credibilidade, perfis de profissionais de saúde, áreas de atendimento especializado e triagem rápida com agendamento direto no WhatsApp.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2 text-xs text-ink/70">
                      <span className="rounded-md bg-surface px-2.5 py-1 border border-line">Agendamento Fácil</span>
                      <span className="rounded-md bg-surface px-2.5 py-1 border border-line">Corpo Clínico</span>
                      <span className="rounded-md bg-surface px-2.5 py-1 border border-line">LGPD Saúde</span>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-line flex items-center justify-between">
                    <span className="text-xs text-muted">Acessibilidade Total</span>
                    <Link
                      to="/contato"
                      className="text-sm font-semibold text-accent hover:text-blue-700 inline-flex items-center gap-1"
                      data-ab-id="demo-action-2"
                    >
                      Quero algo parecido
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Projeto 3: Serviços & Consultorias */}
            {(activeFilter === 'todos' || activeFilter === 'servicos') && (
              <div
                className="group flex flex-col rounded-2xl border border-line bg-white overflow-hidden shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lift"
                data-ab-id="demo-card-3"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-brand/10" data-ab-id="demo-img-wrapper-3">
                  <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-brand/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm shadow-sm" data-ab-id="demo-badge-3">
                    <Sparkles className="size-3 text-accent" />
                    Demonstração Conceitual
                  </span>
                  <img
                    data-ab-id="demo-img-3"
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixid=M3wxMTUyNDI3fDB8MXxzZWFyY2h8MXx8bW9kZXJuJTIwc29mdHdhcmUlMjBkYXNoYm9hcmQlMjByZXNwb25zaXZlJTIwd2Vic2l0ZXxlbnwxfHx8fDE3OTY1NDUxODJ8MA&ixlib=rb-4.1.0&w=1600&q=80&auto=format&fit=crop"
                    alt="Gráficos analíticos e relatórios de inteligência de mercado na tela de um computador portátil"
                    width={4810}
                    height={3207}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-muted mb-2">
                      <span className="font-semibold text-accent uppercase">Serviços & B2B</span>
                      <span>PageSpeed 97</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-brand" data-ab-id="demo-title-3">
                      Apex Consultoria Estratégica
                    </h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed" data-ab-id="demo-desc-3">
                      Design corporativo premium para firmas de consultoria financeira, jurídica e de gestão, com cases de sucesso documentados e formulário de qualificação de leads.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2 text-xs text-ink/70">
                      <span className="rounded-md bg-surface px-2.5 py-1 border border-line">Calculadora de ROI</span>
                      <span className="rounded-md bg-surface px-2.5 py-1 border border-line">Artigos & Insights</span>
                      <span className="rounded-md bg-surface px-2.5 py-1 border border-line">Área de Clientes</span>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-line flex items-center justify-between">
                    <span className="text-xs text-muted">Design Corporativo</span>
                    <Link
                      to="/contato"
                      className="text-sm font-semibold text-accent hover:text-blue-700 inline-flex items-center gap-1"
                      data-ab-id="demo-action-3"
                    >
                      Quero algo parecido
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Projeto 4: Varejo & E-commerce */}
            {(activeFilter === 'todos' || activeFilter === 'varejo') && (
              <div
                className="group flex flex-col rounded-2xl border border-line bg-white overflow-hidden shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lift"
                data-ab-id="demo-card-4"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-brand/10" data-ab-id="demo-img-wrapper-4">
                  <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-brand/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm shadow-sm" data-ab-id="demo-badge-4">
                    <Sparkles className="size-3 text-accent" />
                    Demonstração Conceitual
                  </span>
                  <img
                    data-ab-id="demo-img-4"
                    src="https://images.unsplash.com/photo-1539278383962-a7774385fa02?ixid=M3wxMTUyNDI3fDB8MXxzZWFyY2h8M3x8bW9kZXJuJTIwZWNvbW1lcmNlJTIwc2hvcHBpbmclMjB3ZWJzaXRlJTIwc3RvcmV8ZW58MXx8fHwxNzk2NTQ1MzEwfDA&ixlib=rb-4.1.0&w=1600&q=80&auto=format&fit=crop"
                    alt="Notebook com catálogo moderno de produtos de moda e comércio eletrônico"
                    width={3648}
                    height={5472}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-muted mb-2">
                      <span className="font-semibold text-accent uppercase">Varejo & E-commerce</span>
                      <span>PageSpeed 96</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-brand" data-ab-id="demo-title-4">
                      Lumina Conceito & Moda
                    </h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed" data-ab-id="demo-desc-4">
                      Vitrine comercial com visual minimalista, filtros instantâneos por categoria e checkout direto em um clique para acelerar vendas por dispositivos móveis.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2 text-xs text-ink/70">
                      <span className="rounded-md bg-surface px-2.5 py-1 border border-line">Checkout em 1 Passo</span>
                      <span className="rounded-md bg-surface px-2.5 py-1 border border-line">Zoom de Produto</span>
                      <span className="rounded-md bg-surface px-2.5 py-1 border border-line">Filtro Rápido</span>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-line flex items-center justify-between">
                    <span className="text-xs text-muted">Alta Conversão</span>
                    <Link
                      to="/contato"
                      className="text-sm font-semibold text-accent hover:text-blue-700 inline-flex items-center gap-1"
                      data-ab-id="demo-action-4"
                    >
                      Quero algo parecido
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Projeto 5: Inovação & Design System */}
            {(activeFilter === 'todos' || activeFilter === 'tecnologia' || activeFilter === 'servicos') && (
              <div
                className="group flex flex-col rounded-2xl border border-line bg-white overflow-hidden shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lift"
                data-ab-id="demo-card-5"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-brand/10" data-ab-id="demo-img-wrapper-5">
                  <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-brand/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm shadow-sm" data-ab-id="demo-badge-5">
                    <Sparkles className="size-3 text-accent" />
                    Demonstração Conceitual
                  </span>
                  <img
                    data-ab-id="demo-img-5"
                    src="https://images.unsplash.com/photo-1547658719-da2b51169166?ixid=M3wxMTUyNDI3fDB8MXxzZWFyY2h8M3x8d2ViJTIwZGVzaWduZXIlMjB1aSUyMHV4JTIwZGV2ZWxvcGVyJTIwY29kZXxlbnwxfHx8fDE3OTY1NDUyMjd8MA&ixlib=rb-4.1.0&w=1600&q=80&auto=format&fit=crop"
                    alt="Monitor de alta resolução exibindo interface gráfica de design system digital"
                    width={3908}
                    height={4885}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-muted mb-2">
                      <span className="font-semibold text-accent uppercase">Inovação Digital</span>
                      <span>PageSpeed 100</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-brand" data-ab-id="demo-title-5">
                      Pulse Tech Design System
                    </h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed" data-ab-id="demo-desc-5">
                      Biblioteca digital padronizada com paleta de contrastes WCAG AA, componentes modulares e microinterações pensadas para escala corporativa.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2 text-xs text-ink/70">
                      <span className="rounded-md bg-surface px-2.5 py-1 border border-line">Tokens de Design</span>
                      <span className="rounded-md bg-surface px-2.5 py-1 border border-line">WCAG AA</span>
                      <span className="rounded-md bg-surface px-2.5 py-1 border border-line">Componentes React</span>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-line flex items-center justify-between">
                    <span className="text-xs text-muted">Estúdio Digital</span>
                    <Link
                      to="/contato"
                      className="text-sm font-semibold text-accent hover:text-blue-700 inline-flex items-center gap-1"
                      data-ab-id="demo-action-5"
                    >
                      Quero algo parecido
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Projeto 6: Engenharia & Portais */}
            {(activeFilter === 'todos' || activeFilter === 'servicos') && (
              <div
                className="group flex flex-col rounded-2xl border border-line bg-white overflow-hidden shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lift"
                data-ab-id="demo-card-6"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-brand/10" data-ab-id="demo-img-wrapper-6">
                  <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-brand/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm shadow-sm" data-ab-id="demo-badge-6">
                    <Sparkles className="size-3 text-accent" />
                    Demonstração Conceitual
                  </span>
                  <img
                    data-ab-id="demo-img-6"
                    src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixid=M3wxMTUyNDI3fDB8MXxzZWFyY2h8MXx8d2ViJTIwZGVzaWduZXIlMjB1aSUyMHV4JTIwZGV2ZWxvcGVyJTIwY29kZXxlbnwxfHx8fDE3OTY1NDUyMjd8MA&ixlib=rb-4.1.0&w=1600&q=80&auto=format&fit=crop"
                    alt="Desenvolvedor programando com código fonte e interface web em tela de laptop"
                    width={3882}
                    height={2584}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-muted mb-2">
                      <span className="font-semibold text-accent uppercase">Engenharia Web</span>
                      <span>PageSpeed 99</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-brand" data-ab-id="demo-title-6">
                      Engenho Pro Soluções
                    </h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed" data-ab-id="demo-desc-6">
                      Portal corporativo com catálogo de obras, área para download de laudos técnicos e integração segura para solicitação de orçamentos complexos.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2 text-xs text-ink/70">
                      <span className="rounded-md bg-surface px-2.5 py-1 border border-line">Galeria de Obras</span>
                      <span className="rounded-md bg-surface px-2.5 py-1 border border-line">Formulário em Etapas</span>
                      <span className="rounded-md bg-surface px-2.5 py-1 border border-line">Segurança HTTPS</span>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-line flex items-center justify-between">
                    <span className="text-xs text-muted">Alta Confiabilidade</span>
                    <Link
                      to="/contato"
                      className="text-sm font-semibold text-accent hover:text-blue-700 inline-flex items-center gap-1"
                      data-ab-id="demo-action-6"
                    >
                      Quero algo parecido
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Detalhamento dos Recursos e Responsividade */}
      <section className="bg-white py-20 border-t border-line" data-ab-id="demo-recursos-secao">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-accent" data-ab-id="demo-recursos-badge">
                Engenharia de Ponta
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl" data-ab-id="demo-recursos-titulo">
                Adaptabilidade perfeita do smartphone ao monitor ultrawide
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted" data-ab-id="demo-recursos-desc">
                Não criamos sites genéricos que apenas diminuem o tamanho no celular. Nossas interfaces reorganizam os elementos estrategicamente para que a leitura, os botões e a conversão permaneçam intuitivos.
              </p>
              <div className="mt-8 space-y-4" data-ab-id="demo-recursos-itens">
                <div className="flex items-start gap-3 rounded-xl bg-surface p-4 border border-line">
                  <Smartphone className="size-6 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-brand text-sm">Design Mobile-First</h4>
                    <p className="text-xs text-muted mt-1">Navegação adaptada ao toque de polegar, fontes legíveis sem zoom e carregamento imediato em conexões 4G/5G.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-xl bg-surface p-4 border border-line">
                  <Laptop className="size-6 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-brand text-sm">Densidade Corporativa no Desktop</h4>
                    <p className="text-xs text-muted mt-1">Aproveitamento inteligente do espaço com layouts de alta autoridade, dashboards limpos e microinterações.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-xl bg-surface p-4 border border-line">
                  <Zap className="size-6 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-brand text-sm">Prazos de Entrega Reduzidos em até 70%</h4>
                    <p className="text-xs text-muted mt-1">O motor do AND  Builder constrói o código limpo e o design system em minutos, acelerando sua ida ao mercado.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-brand p-8 text-white shadow-soft flex flex-col justify-center">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-accent text-white mb-6">
                <Layers className="size-6" />
              </span>
              <h3 className="font-display text-2xl font-bold">Gostaria de ver uma demonstração com os dados da sua empresa?</h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Criamos um rascunho visual conceitual personalizado baseado no seu nicho, serviços e identidade de marca antes de você tomar qualquer decisão contratual.
              </p>
              <div className="mt-8">
                <Link
                  to="/contato"
                  className="inline-flex items-center justify-center rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-blue-500 w-full sm:w-auto"
                >
                  Solicitar Demonstração Gratuita do Meu Setor
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
