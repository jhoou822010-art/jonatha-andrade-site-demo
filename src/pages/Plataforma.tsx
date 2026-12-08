import { Link } from 'react-router-dom';
import { 
  Cpu, 
  Server, 
  ShieldCheck, 
  Layers, 
  Zap, 
  Lock, 
  Share2, 
  FileCheck, 
  Workflow, 
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Database,
  CloudLightning,
  SlidersHorizontal,
  MessageCircle,
  BarChart3,
  CreditCard
} from 'lucide-react';

export default function Plataforma() {
  return (
    <main className="bg-surface text-ink" data-ab-id="plataforma-page">
      {/* Hero Plataforma */}
      <section className="relative overflow-hidden bg-brand py-20 text-white sm:py-24" data-ab-id="plataforma-hero">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/30 via-brand to-brand" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/20 px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-200 uppercase ring-1 ring-accent/40" data-ab-id="plataforma-hero-badge">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Arquitetura de Engenharia de Software
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl" data-ab-id="plataforma-hero-title">
              O motor tecnológico por trás de sites modernos e escaláveis
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-300" data-ab-id="plataforma-hero-text">
              Eliminamos templates engessados e lentos de plataformas legadas. O AND  Builder une inteligência de geração estática, componentes React nativos e infraestrutura distribuída na nuvem.
            </p>
            <div className="mt-8 flex flex-wrap gap-4" data-ab-id="plataforma-hero-actions">
              <Link
                to="/contato"
                className="inline-flex items-center justify-center rounded-xl bg-accent px-6 py-3.5 text-base font-semibold text-white shadow-soft transition-all duration-200 hover:bg-blue-500"
                data-ab-id="plataforma-hero-btn-demo"
              >
                Agendar Demonstração Técnica
                <ArrowRight className="ml-2 size-5" aria-hidden="true" />
              </Link>
              <Link
                to="/como-funciona"
                className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/10"
                data-ab-id="plataforma-hero-btn-processo"
              >
                Ver como funciona o fluxo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pilares Técnicos */}
      <section className="py-20 sm:py-28" data-ab-id="plataforma-pilares-secao">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16" data-ab-id="plataforma-pilares-header">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">Engenharia sem Legado</span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Por que a tecnologia do AND  Builder é superior?
            </h2>
            <p className="mt-4 text-base text-muted">
              Desenvolvido com tecnologias modernas (React, Vite, TypeScript, Tailwind) para garantir velocidade máxima, facilidade de manutenção e indexação privilegiada nos motores de busca.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3" data-ab-id="plataforma-grid-pilares">
            <div className="rounded-2xl border border-line bg-white p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lift" data-ab-id="pilar-motor-ia">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent mb-6">
                <Cpu className="size-6" />
              </span>
              <h3 className="font-display text-xl font-bold text-brand">Motor Inteligente de Layout</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Nossa IA analisa a proposta de valor e a densidade de conteúdo do seu segmento para compor hierarquia visual perfeita, contrastes WCAG e chamadas estratégicas.
              </p>
              <div className="mt-4 pt-4 border-t border-line text-xs font-semibold text-brand flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-accent" />
                Zero páginas genéricas
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-white p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lift" data-ab-id="pilar-serverless">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent mb-6">
                <CloudLightning className="size-6" />
              </span>
              <h3 className="font-display text-xl font-bold text-brand">Arquitetura Serverless & Edge</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Os sites são distribuídos globalmente via redes CDN de borda. O conteúdo é entregue em frações de segundo para qualquer usuário em território nacional.
              </p>
              <div className="mt-4 pt-4 border-t border-line text-xs font-semibold text-brand flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-accent" />
                Latência média abaixo de 80ms
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-white p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lift" data-ab-id="pilar-painel">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent mb-6">
                <SlidersHorizontal className="size-6" />
              </span>
              <h3 className="font-display text-xl font-bold text-brand">Painel Descomplicado</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Você e sua equipe têm total autonomia para alterar textos, trocar fotos, cadastrar novidades ou adicionar serviços sem precisar codificar uma única linha.
              </p>
              <div className="mt-4 pt-4 border-t border-line text-xs font-semibold text-brand flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-accent" />
                Editor visual intuitivo
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-white p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lift" data-ab-id="pilar-seguranca">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent mb-6">
                <Lock className="size-6" />
              </span>
              <h3 className="font-display text-xl font-bold text-brand">Segurança e LGPD Nativas</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Certificados SSL automatizados, formulários criptografados de ponta a ponta e termos de privacidade estritamente em conformidade com a legislação brasileira.
              </p>
              <div className="mt-4 pt-4 border-t border-line text-xs font-semibold text-brand flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-accent" />
                Proteção contra injeções e ataques
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-white p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lift" data-ab-id="pilar-seo">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent mb-6">
                <Zap className="size-6" />
              </span>
              <h3 className="font-display text-xl font-bold text-brand">Core Web Vitals Imbatíveis</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Eliminamos scripts pesados desnecessários. Suas páginas carregam como um aplicativo nativo, garantindo posições de destaque no Google orgânico.
              </p>
              <div className="mt-4 pt-4 border-t border-line text-xs font-semibold text-brand flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-accent" />
                Índice 95+ garantido em relatórios
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-white p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lift" data-ab-id="pilar-banco">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent mb-6">
                <Database className="size-6" />
              </span>
              <h3 className="font-display text-xl font-bold text-brand">Banco de Dados e APIs</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Capacidade de evolução para sistemas mais complexos com tabelas relacionais, endpoints seguros e comunicação em tempo real quando seu negócio demandar.
              </p>
              <div className="mt-4 pt-4 border-t border-line text-xs font-semibold text-brand flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-accent" />
                Pronto para crescer com a empresa
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Integrações */}
      <section className="bg-white py-20 border-y border-line" data-ab-id="plataforma-integracoes-secao">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">Conectividade Total</span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Integrações nativas com as ferramentas que você já utiliza
            </h2>
            <p className="mt-4 text-base text-muted">
              Não perca nenhum lead ou venda. Seu site conecta-se com precisão aos seus canais de atendimento, vendas e marketing.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-line bg-surface p-6 flex flex-col items-center text-center">
              <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-green-500/10 text-green-600 mb-4">
                <MessageCircle className="size-7" />
              </span>
              <h4 className="font-display text-lg font-bold text-brand">WhatsApp Business</h4>
              <p className="mt-2 text-xs text-muted leading-relaxed">Botões inteligentes de contato com mensagens pré-configuradas e rastreamento de cliques.</p>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 flex flex-col items-center text-center">
              <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600 mb-4">
                <BarChart3 className="size-7" />
              </span>
              <h4 className="font-display text-lg font-bold text-brand">Google Analytics 4 & Meta</h4>
              <p className="mt-2 text-xs text-muted leading-relaxed">Pixel de conversão e eventos de clique mapeados para maximizar o retorno dos seus anúncios pagos.</p>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 flex flex-col items-center text-center">
              <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-600 mb-4">
                <Workflow className="size-7" />
              </span>
              <h4 className="font-display text-lg font-bold text-brand">CRMs de Vendas</h4>
              <p className="mt-2 text-xs text-muted leading-relaxed">Envio instantâneo dos formulários diretamente para RD Station, HubSpot, Kommo ou Pipedrive.</p>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 flex flex-col items-center text-center">
              <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 mb-4">
                <CreditCard className="size-7" />
              </span>
              <h4 className="font-display text-lg font-bold text-brand">Gateways de Pagamento</h4>
              <p className="mt-2 text-xs text-muted leading-relaxed">Checkout transparente com PIX imediato, cartões de crédito e conciliação bancária.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA da Plataforma */}
      <section className="bg-brand py-20 text-white" data-ab-id="plataforma-cta-secao">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl" data-ab-id="plataforma-cta-titulo">
            Pronto para colocar sua empresa na infraestrutura web mais veloz do mercado?
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg" data-ab-id="plataforma-cta-desc">
            Agende uma apresentação consultiva para entender como nossa arquitetura acelera a conversão e protege a reputação da sua marca.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              to="/contato"
              className="inline-flex items-center justify-center rounded-xl bg-accent px-8 py-3.5 text-base font-semibold text-white shadow-soft transition-colors hover:bg-blue-500"
              data-ab-id="plataforma-cta-btn"
            >
              Falar com Nossos Especialistas
              <ArrowRight className="ml-2 size-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
