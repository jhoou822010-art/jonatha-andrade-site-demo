import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Rocket, 
  Building2, 
  ShoppingCart, 
  Cpu, 
  Gauge, 
  Palette, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles,
  Zap,
  HelpCircle
} from 'lucide-react';

interface ServiceItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  features: string[];
  metrics: string;
  ctaText: string;
  icon: typeof Rocket;
}

const servicesData: ServiceItem[] = [
  {
    id: 'landing-pages',
    badge: 'Alta Conversão',
    title: 'Landing Pages de Alta Conversão',
    description: 'Páginas de vendas estrategicamente arquitetadas para transformar visitantes casuais em clientes qualificados, com narrativa persuasiva e carregamento relâmpago.',
    features: [
      'Estrutura baseada em gatilhos e psicologia de decisão',
      'Tempo de abertura inferior a 0.8s (Google PageSpeed 95+)',
      'Integração direta com WhatsApp, CRM e pixels de rastreamento',
      'Testes A/B nativos e formulários inteligentes'
    ],
    metrics: 'Até 3.4x mais conversão em campanhas pagas',
    ctaText: 'Solicitar Landing Page',
    icon: Rocket
  },
  {
    id: 'sites-institucionais',
    badge: 'Autoridade & Marca',
    title: 'Sites Institucionais e Portais Corporativos',
    description: 'Construção da presença digital de referência para empresas, escritórios e consultorias que necessitam transmitir solidez imediata a investidores e clientes.',
    features: [
      'Arquitetura de informação completa e intuitiva',
      'Páginas de governança, história, serviços e equipe',
      'Acessibilidade digital e conformidade internacional WCAG',
      'Painel ágil para atualização de notícias e comunicados'
    ],
    metrics: '99.9% de aprovação de imagem de marca percebida',
    ctaText: 'Criar Site Institucional',
    icon: Building2
  },
  {
    id: 'ecommerce-catalogos',
    badge: 'Vendas Digitais',
    title: 'E-commerce e Catálogos de Produtos Otimizados',
    description: 'Plataformas de venda visualmente atraentes com vitrines dinâmicas, navegação ultra-fluida e experiência de compra sem atritos.',
    features: [
      'Filtros inteligentes por categoria, preço e atributos',
      'Checkout express integrado aos principais gateways do Brasil',
      'Gestão facilitada de estoque e pedidos em tempo real',
      'Otimizado para compras rápidas via smartphone'
    ],
    metrics: 'Menos 42% de abandono de carrinho na média',
    ctaText: 'Montar E-commerce',
    icon: ShoppingCart
  },
  {
    id: 'aplicacoes-web',
    badge: 'Sistemas & Portais',
    title: 'Aplicações Web e Portais Customizados',
    description: 'Sistemas web sob medida para automação de processos, áreas de clientes, portais de agendamento e ferramentas exclusivas para a sua operação.',
    features: [
      'Ambientes seguros com autenticação e níveis de acesso',
      'Dashboards gráficos de acompanhamento em tempo real',
      'APIs estruturadas e integração com softwares legados',
      'Alta escalabilidade sem custos de servidor ocioso'
    ],
    metrics: 'Automação de até 80% das rotinas manuais',
    ctaText: 'Desenvolver Aplicação',
    icon: Cpu
  },
  {
    id: 'seo-performance',
    badge: 'Visibilidade Orgânica',
    title: 'SEO Técnico & Otimização Core Web Vitals',
    description: 'Engenharia de performance para posicionar sua empresa nas primeiras páginas do Google e manter seu site ultrarrápido em qualquer dispositivo.',
    features: [
      'Auditoria completa de metatags, schema.org e sitemaps',
      'Otimização de imagens no formato WebP e carregamento dinâmico',
      'Índices LCP, FID e CLS classificados na faixa verde máxima',
      'Estratégia semântica para buscas locais e nacionais'
    ],
    metrics: 'Score 98+ constante no Google PageSpeed Insights',
    ctaText: 'Otimizar meu Site',
    icon: Gauge
  },
  {
    id: 'identidade-design-system',
    badge: 'Design Exclusivo',
    title: 'Identidade Digital & Design System sob Medida',
    description: 'Criação visual única que harmoniza tipografia, paletas de cores tecnológicas e componentes reutilizáveis, garantindo coerência em todos os pontos de contato.',
    features: [
      'Biblioteca de componentes modernos (botões, cards, modais)',
      'Guia de estilo digital completo com tokens de cor e tipografia',
      'Microinterações e animações elegantes de feedback',
      'Design responsivo desenhado para todas as proporções de tela'
    ],
    metrics: 'Padrão visual de estúdio premiado de tecnologia',
    ctaText: 'Projetar Design System',
    icon: Palette
  },
  {
    id: 'hospedagem-suporte',
    badge: 'Tranquilidade Total',
    title: 'Hospedagem em Nuvem Gerenciada & Suporte',
    description: 'Infraestrutura serverless com redundância global, certificados de segurança de nível bancário e suporte humano consultivo para o seu negócio.',
    features: [
      'Certificado SSL dedicado com renovação automatizada',
      'Backups diários e proteção contra ataques DDoS',
      'SLA de 99.9% de disponibilidade com CDN global',
      'Canal direto via WhatsApp com especialistas de engenharia'
    ],
    metrics: 'Disponibilidade de 99.98% auditada 24/7',
    ctaText: 'Contratar Hospedagem e Suporte',
    icon: ShieldCheck
  }
];

export default function Servicos() {
  const [selectedService, setSelectedService] = useState('landing-pages');
  const [fastQuoteStep, setFastQuoteStep] = useState(false);

  return (
    <main className="bg-surface text-ink" data-ab-id="servicos-page">
      {/* Hero dos Serviços */}
      <section className="relative overflow-hidden bg-brand py-20 text-white sm:py-24" data-ab-id="servicos-hero">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/30 via-brand to-brand" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/20 px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-200 uppercase ring-1 ring-accent/40" data-ab-id="servicos-hero-badge">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Catálogo de Soluções Especializadas
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl" data-ab-id="servicos-hero-title">
              7 Serviços Estratégicos para Dominar o Ambiente Digital
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-300" data-ab-id="servicos-hero-text">
              Do código à identidade visual, unimos inteligência artificial de ponta a rigor técnico para entregar projetos com velocidade inigualável, conversão comprovada e suporte integral.
            </p>
            <div className="mt-8 flex flex-wrap gap-4" data-ab-id="servicos-hero-ctas">
              <Link
                to="/contato"
                className="inline-flex items-center justify-center rounded-xl bg-accent px-6 py-3.5 text-base font-semibold text-white shadow-soft transition-all duration-200 hover:bg-blue-500 hover:shadow-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                data-ab-id="servicos-hero-btn-orcamento"
              >
                Solicitar Proposta Sob Medida
                <ArrowRight className="ml-2 size-5" aria-hidden="true" />
              </Link>
              <a
                href="#catalogo"
                className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10"
                data-ab-id="servicos-hero-btn-catalogo"
              >
                Explorar os 7 Serviços
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Catálogo dos 7 Serviços */}
      <section id="catalogo" className="py-20 sm:py-28" data-ab-id="servicos-lista-secao">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16" data-ab-id="servicos-cabecalho">
            <span className="text-xs font-bold uppercase tracking-wider text-accent" data-ab-id="servicos-subtitulo">
              Ecossistema Completo
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl" data-ab-id="servicos-titulo-secao">
              Soluções Desenhadas para Cada Fase do Seu Negócio
            </h2>
            <p className="mt-4 text-base text-muted" data-ab-id="servicos-desc-secao">
              Cada serviço é executado com arquitetura moderna, responsividade total em todos os dispositivos e código otimizado para os mecanismos de busca.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2" data-ab-id="servicos-grid">
            {servicesData.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  className="flex flex-col justify-between rounded-2xl border border-line bg-white p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lift"
                  data-ab-id={`servico-card-${index + 1}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <span className="inline-flex size-14 items-center justify-center rounded-xl bg-brand/5 text-brand ring-1 ring-brand/10">
                        <Icon className="size-7" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent" data-ab-id={`servico-badge-${index + 1}`}>
                        {service.badge}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold tracking-tight text-brand mb-3" data-ab-id={`servico-titulo-${index + 1}`}>
                      {service.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-muted mb-6" data-ab-id={`servico-desc-${index + 1}`}>
                      {service.description}
                    </p>

                    <div className="mb-6 rounded-xl bg-surface p-4 border border-line" data-ab-id={`servico-metrica-box-${index + 1}`}>
                      <div className="flex items-center gap-2 text-xs font-medium text-brand">
                        <Zap className="size-4 text-accent" aria-hidden="true" />
                        <span>Impacto estimado:</span>
                        <strong className="font-semibold text-ink">{service.metrics}</strong>
                      </div>
                    </div>

                    <h4 className="text-xs font-bold uppercase tracking-wider text-muted mb-3">Diferenciais Inclusos:</h4>
                    <ul className="space-y-2.5 mb-8" data-ab-id={`servico-features-${index + 1}`}>
                      {service.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5 text-sm text-ink/80">
                          <CheckCircle2 className="size-4 shrink-0 text-accent mt-0.5" aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to="/contato"
                    className="inline-flex w-full items-center justify-center rounded-xl bg-brand/5 py-3 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
                    data-ab-id={`servico-cta-btn-${index + 1}`}
                  >
                    {service.ctaText}
                    <ArrowRight className="ml-2 size-4" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparativo de Pacotes */}
      <section className="bg-white py-20 border-y border-line" data-ab-id="servicos-comparativo-secao">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">Transparência Estrutural</span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Comparativo de Formatos de Implementação
            </h2>
            <p className="mt-4 text-base text-muted">
              Seja para um lançamento relâmpago ou para a estruturação completa da presença corporativa da sua organização.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Pacote 1 */}
            <div className="rounded-2xl border border-line bg-surface p-8 shadow-sm flex flex-col justify-between" data-ab-id="pacote-express">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-muted">Solução Ágil</span>
                <h3 className="mt-2 font-display text-2xl font-bold text-brand">Landing Express</h3>
                <p className="mt-3 text-sm text-muted">Ideal para campanhas pontuais, lançamentos de produtos e captação rápida de leads.</p>
                <div className="my-6 border-t border-line pt-6">
                  <p className="text-xs text-muted mb-4 uppercase font-semibold">O que inclui:</p>
                  <ul className="space-y-3 text-sm text-ink">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="size-4 text-accent" /> 1 Página de Altíssima Conversão
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="size-4 text-accent" /> Integração com WhatsApp & CRM
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="size-4 text-accent" /> Core Web Vitals faixa verde (95+)
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="size-4 text-accent" /> Entrega em até 48 horas úteis
                    </li>
                  </ul>
                </div>
              </div>
              <Link
                to="/contato"
                className="mt-6 block text-center rounded-xl border border-brand bg-white py-3 text-sm font-semibold text-brand hover:bg-brand/5"
                data-ab-id="pacote-express-cta"
              >
                Solicitar Landing Express
              </Link>
            </div>

            {/* Pacote 2 - Destaque */}
            <div className="rounded-2xl border-2 border-accent bg-white p-8 shadow-lift relative flex flex-col justify-between" data-ab-id="pacote-corporativo">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
                Mais Escolhido
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-accent">Presença Plena</span>
                <h3 className="mt-2 font-display text-2xl font-bold text-brand">Portal Corporativo</h3>
                <p className="mt-3 text-sm text-muted">Para empresas consolidadas que necessitam de presença digital de autoridade máxima.</p>
                <div className="my-6 border-t border-line pt-6">
                  <p className="text-xs text-muted mb-4 uppercase font-semibold">O que inclui:</p>
                  <ul className="space-y-3 text-sm text-ink">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="size-4 text-accent" /> Até 8 páginas completas e dinâmicas
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="size-4 text-accent" /> Design System sob medida para a marca
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="size-4 text-accent" /> SEO Técnico estruturado no Google
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="size-4 text-accent" /> Painel de administração simplificado
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="size-4 text-accent" /> Hospedagem e suporte premium por 1 ano
                    </li>
                  </ul>
                </div>
              </div>
              <Link
                to="/contato"
                className="mt-6 block text-center rounded-xl bg-accent py-3.5 text-sm font-semibold text-white shadow-soft hover:bg-blue-500"
                data-ab-id="pacote-corporativo-cta"
              >
                Solicitar Portal Corporativo
              </Link>
            </div>

            {/* Pacote 3 */}
            <div className="rounded-2xl border border-line bg-surface p-8 shadow-sm flex flex-col justify-between" data-ab-id="pacote-custom">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-muted">Sob Demanda</span>
                <h3 className="mt-2 font-display text-2xl font-bold text-brand">Aplicação & E-commerce</h3>
                <p className="mt-3 text-sm text-muted">Sistemas web integrados, catálogos avançados e portais com regras de negócio customizadas.</p>
                <div className="my-6 border-t border-line pt-6">
                  <p className="text-xs text-muted mb-4 uppercase font-semibold">O que inclui:</p>
                  <ul className="space-y-3 text-sm text-ink">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="size-4 text-accent" /> Plataforma completa com banco de dados
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="size-4 text-accent" /> Gateways de pagamento e checkout
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="size-4 text-accent" /> Painéis de controle e relatórios analíticos
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="size-4 text-accent" /> Engenharia sob medida com SLA dedicado
                    </li>
                  </ul>
                </div>
              </div>
              <Link
                to="/contato"
                className="mt-6 block text-center rounded-xl border border-brand bg-white py-3 text-sm font-semibold text-brand hover:bg-brand/5"
                data-ab-id="pacote-custom-cta"
              >
                Falar com Arquiteto de Software
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Chamada Final */}
      <section className="bg-brand py-20 text-white" data-ab-id="servicos-chamada-final">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl" data-ab-id="servicos-chamada-titulo">
            Precisa de uma recomendação personalizada para o seu setor?
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg" data-ab-id="servicos-chamada-texto">
            Nossos consultores analisam seu momento de mercado e sugerem a solução com o retorno de investimento mais acelerado.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row" data-ab-id="servicos-chamada-acoes">
            <Link
              to="/contato"
              className="inline-flex items-center justify-center rounded-xl bg-accent px-8 py-3.5 text-base font-semibold text-white shadow-soft transition-colors hover:bg-blue-500"
              data-ab-id="servicos-chamada-btn"
            >
              Falar com um Consultor Agora
            </Link>
            <Link
              to="/demonstracoes"
              className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/10"
              data-ab-id="servicos-chamada-btn-demo"
            >
              Ver Exemplos de Projetos
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
