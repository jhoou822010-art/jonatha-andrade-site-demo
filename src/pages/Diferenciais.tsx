import { Link } from 'react-router-dom';
import { 
  Check, 
  X, 
  Sparkles, 
  ArrowRight, 
  Zap, 
  Code2, 
  DollarSign, 
  Users, 
  ShieldCheck, 
  TrendingUp,
  Cpu,
  Clock
} from 'lucide-react';

export default function Diferenciais() {
  const comparisonItems = [
    {
      feature: 'Tempo médio de entrega',
      andBuilder: '2 a 7 dias úteis com rigor estético',
      agencia: '45 a 90 dias de espera',
      criadorGenerico: 'Instantâneo, porém trabalho manual todo seu'
    },
    {
      feature: 'Qualidade do Código e Performance',
      andBuilder: 'React + Tailwind puro, PageSpeed 95+',
      agencia: 'Frequentemente pesado com plugins legados',
      criadorGenerico: 'Código inchado, nota 40-60 no Google'
    },
    {
      feature: 'Exclusividade Visual & Design System',
      andBuilder: 'Identidade sob medida, nada de templates batidos',
      agencia: 'Personalizado, porém custo exorbitante',
      criadorGenerico: 'Mesmos templates usados por milhares'
    },
    {
      feature: 'Suporte Consultivo Humano',
      andBuilder: 'WhatsApp direto com especialistas no Brasil',
      agencia: 'Atendimento lento via tickets ou filas',
      criadorGenerico: 'Chatbot em inglês ou fóruns de ajuda'
    },
    {
      feature: 'Previsibilidade Financeira',
      andBuilder: 'Preço fechado e justo, sem taxas ocultas',
      agencia: 'Orçamentos voláteis com cobrança por hora',
      criadorGenerico: 'Assinaturas que encarecem a cada recurso'
    },
    {
      feature: 'Conformidade LGPD e Segurança Bancária',
      andBuilder: 'Incluso nativamente com SSL e criptografia',
      agencia: 'Cobrado à parte como serviço extra',
      criadorGenerico: 'Básico, sem garantias contratuais'
    }
  ];

  return (
    <main className="bg-surface text-ink" data-ab-id="diferenciais-page">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand py-20 text-white sm:py-24" data-ab-id="dif-hero">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/30 via-brand to-brand" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent/20 px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-200 uppercase ring-1 ring-accent/40" data-ab-id="dif-hero-badge">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Vantagem Competitiva Real
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl max-w-4xl mx-auto" data-ab-id="dif-hero-title">
            Por que líderes de mercado escolhem o AND  Builder?
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-300 max-w-2xl mx-auto" data-ab-id="dif-hero-text">
            Combinamos a velocidade e o custo inteligente da tecnologia moderna com a sofisticação visual e o cuidado humano que apenas as melhores agências oferecem.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              to="/contato"
              className="inline-flex items-center justify-center rounded-xl bg-accent px-6 py-3.5 text-base font-semibold text-white shadow-soft transition-colors hover:bg-blue-500"
              data-ab-id="dif-hero-cta"
            >
              Fazer Comparativo do Meu Site
              <ArrowRight className="ml-2 size-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Quadro Comparativo */}
      <section className="py-20 sm:py-28" data-ab-id="dif-comparativo-secao">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">Análise Frente a Frente</span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              AND  Builder versus Métodos Tradicionais
            </h2>
            <p className="mt-4 text-base text-muted">
              Veja a diferença prática entre ter seu site desenvolvido com a nossa engenharia ágil ou pelos caminhos convencionais.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-line shadow-sm bg-white" data-ab-id="dif-tabela-box">
            <table className="w-full text-left text-sm" data-ab-id="dif-tabela">
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="p-6 text-sm font-bold text-ink w-1/4">Critério de Avaliação</th>
                  <th scope="col" className="p-6 text-sm font-bold bg-accent/5 text-accent w-1/4 border-x border-accent/20">
                    <div className="flex items-center gap-1.5 font-display text-base">
                      <Sparkles className="size-4" />
                      AND  Builder
                    </div>
                    <span className="text-xs font-normal text-muted block mt-0.5">Tecnologia + Consultoria</span>
                  </th>
                  <th scope="col" className="p-6 text-sm font-bold text-muted w-1/4">Agências Tradicionais</th>
                  <th scope="col" className="p-6 text-sm font-bold text-muted w-1/4">Criadores Genéricos / DIY</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {comparisonItems.map((item, idx) => (
                  <tr key={idx} className="hover:bg-surface/50 transition-colors">
                    <td className="p-6 font-semibold text-brand">
                      {item.feature}
                    </td>
                    <td className="p-6 bg-accent/5 border-x border-accent/20 font-medium text-brand">
                      <div className="flex items-start gap-2">
                        <Check className="size-4 text-accent mt-0.5 shrink-0" />
                        <span>{item.andBuilder}</span>
                      </div>
                    </td>
                    <td className="p-6 text-muted">
                      <div className="flex items-start gap-2">
                        <X className="size-4 text-red-400 mt-0.5 shrink-0" />
                        <span>{item.agencia}</span>
                      </div>
                    </td>
                    <td className="p-6 text-muted">
                      <div className="flex items-start gap-2">
                        <X className="size-4 text-red-400 mt-0.5 shrink-0" />
                        <span>{item.criadorGenerico}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Os 4 Grandes Diferenciais em Detalhes */}
      <section className="bg-white py-20 border-t border-line" data-ab-id="dif-detalhes-secao">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent mb-4">
                <Clock className="size-6" />
              </span>
              <h3 className="font-display text-lg font-bold text-brand">Velocidade Recorde</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Entregamos seu projeto pronto para vender em dias, não em meses. Você testa e valida no mercado imediatamente sem perder oportunidades.
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent mb-4">
                <Code2 className="size-6" />
              </span>
              <h3 className="font-display text-lg font-bold text-brand">Código Limpo & Semântico</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Construído em React moderno, sem plugins lentos que quebram a cada atualização. Estrutura semântica que o robô do Google adora indexar.
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent mb-4">
                <DollarSign className="size-6" />
              </span>
              <h3 className="font-display text-lg font-bold text-brand">Custo Justo & Previsível</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Redução de até 60% em relação aos orçamentos inflacionados de agências convencionais, com qualidade estética comprovadamente superior.
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent mb-4">
                <Users className="size-6" />
              </span>
              <h3 className="font-display text-lg font-bold text-brand">Consultoria Brasileira</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Especialistas que entendem os hábitos de consumo do público brasileiro: WhatsApp em primeiro lugar, PIX instantâneo e linguagem direta.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="bg-brand py-20 text-white" data-ab-id="dif-cta-secao">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl" data-ab-id="dif-cta-titulo">
            Chega de sofrer com sites lentos ou prazos estourados
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg" data-ab-id="dif-cta-desc">
            Dê um salto de autoridade digital e comece a colher resultados reais com a plataforma AND  Builder.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              to="/contato"
              className="inline-flex items-center justify-center rounded-xl bg-accent px-8 py-3.5 text-base font-semibold text-white shadow-soft transition-colors hover:bg-blue-500"
              data-ab-id="dif-cta-btn"
            >
              Falar com um Consultor Especialista
              <ArrowRight className="ml-2 size-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
