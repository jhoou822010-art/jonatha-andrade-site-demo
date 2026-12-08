import { Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Clock, 
  FileSearch, 
  Compass, 
  Wand2, 
  Palette, 
  CheckCheck, 
  Globe2,
  CalendarCheck,
  ShieldAlert,
  Zap
} from 'lucide-react';

export default function ComoFunciona() {
  const steps = [
    {
      number: '01',
      icon: FileSearch,
      title: 'Diagnóstico e Alinhamento Estratégico',
      time: 'Dia 1',
      desc: 'Compreendemos os objetivos do seu negócio, perfil do cliente ideal, concorrentes e diferenciais competitivos por meio de um questionário consultivo rápido e direto.'
    },
    {
      number: '02',
      icon: Compass,
      title: 'Planejamento Estrutural & Arquitetura',
      time: 'Dia 2',
      desc: 'Mapeamos o fluxo de navegação, a hierarquia das seções, a copy persuasiva de cada bloco e as integrações necessárias (WhatsApp, formulários, CRM).'
    },
    {
      number: '03',
      icon: Wand2,
      title: 'Geração Inteligente com Motor IA',
      time: 'Dia 3',
      desc: 'O motor do AND  Builder monta a estrutura em código limpo (React + Tailwind), criando a base semântica acessível e pronta para altíssima performance.'
    },
    {
      number: '04',
      icon: Palette,
      title: 'Personalização Exclusiva de Design',
      time: 'Dia 4',
      desc: 'Nossos designers refinam cada detalhe visual: paleta de cores, tipografia equilibrada, microinterações, iconografia personalizada e acabamento profissional.'
    },
    {
      number: '05',
      icon: CheckCheck,
      title: 'Testes de Usabilidade & Performance',
      time: 'Dia 5',
      desc: 'Validação rigorosa em dezenas de resoluções de tela (smartphones, tablets, computadores), testes de carregamento Core Web Vitals e revisão ortográfica.'
    },
    {
      number: '06',
      icon: Globe2,
      title: 'Publicação com Domínio e Suporte Ativo',
      time: 'Dia 6',
      desc: 'Configuração do seu domínio oficial (.com.br ou .com), emissão do certificado SSL bancário, indexação no Google e treinamento guiado do painel.'
    }
  ];

  return (
    <main className="bg-surface text-ink" data-ab-id="como-funciona-page">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand py-20 text-white sm:py-24" data-ab-id="cf-hero">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/30 via-brand to-brand" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent/20 px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-200 uppercase ring-1 ring-accent/40" data-ab-id="cf-hero-badge">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Metodologia Sem Burocracia
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl max-w-4xl mx-auto" data-ab-id="cf-hero-title">
            Como Funciona: Do conceito ao site no ar em 6 passos lineares
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-300 max-w-2xl mx-auto" data-ab-id="cf-hero-text">
            Esqueça meses de reuniões intermináveis e agências tradicionais que nunca cumprem cronogramas. No AND  Builder, todo o processo é transparente, rápido e previsível.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              to="/contato"
              className="inline-flex items-center justify-center rounded-xl bg-accent px-6 py-3.5 text-base font-semibold text-white shadow-soft transition-colors hover:bg-blue-500"
              data-ab-id="cf-hero-cta"
            >
              Iniciar Meu Projeto Hoje
              <ArrowRight className="ml-2 size-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Os 6 Passos */}
      <section className="py-20 sm:py-28" data-ab-id="cf-passos-secao">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">Fluxo Linear e Produtivo</span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              6 etapas claras para uma presença digital impecável
            </h2>
            <p className="mt-4 text-base text-muted">
              Você acompanha em tempo real cada avanço com um link de homologação exclusivo antes de qualquer publicação definitiva.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3" data-ab-id="cf-passos-grid">
            {steps.map((st, idx) => {
              const Icon = st.icon;
              return (
                <div
                  key={idx}
                  className="relative rounded-2xl border border-line bg-white p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lift flex flex-col justify-between"
                  data-ab-id={`cf-passo-card-${idx + 1}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-display text-3xl font-extrabold text-accent/30">
                        {st.number}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/5 px-3 py-1 text-xs font-semibold text-brand">
                        <Clock className="size-3.5 text-accent" />
                        {st.time}
                      </span>
                    </div>

                    <div className="inline-flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent mb-4">
                      <Icon className="size-6" />
                    </div>

                    <h3 className="font-display text-xl font-bold text-brand mb-3">
                      {st.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-muted">
                      {st.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-line flex items-center text-xs font-medium text-brand">
                    <CheckCircle2 className="size-4 text-accent mr-2" />
                    Etapa validada com você
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tabela de Prazos Transparentes */}
      <section className="bg-white py-20 border-t border-line" data-ab-id="cf-prazos-secao">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">Compromisso Contratual</span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Tabela de Prazos Transparentes de Entrega
            </h2>
            <p className="mt-4 text-base text-muted">
              Sabemos que seu tempo é dinheiro. Por isso nossos prazos são fixados em contrato com garantia de entrega pontual.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-line shadow-sm" data-ab-id="cf-tabela-container">
            <table className="w-full text-left text-sm" data-ab-id="cf-tabela">
              <thead className="bg-brand text-white text-xs uppercase tracking-wider font-semibold">
                <tr>
                  <th scope="col" className="px-6 py-4">Tipo de Solução</th>
                  <th scope="col" className="px-6 py-4">Diagnóstico & Wireframe</th>
                  <th scope="col" className="px-6 py-4">Desenvolvimento & Design</th>
                  <th scope="col" className="px-6 py-4">Homologação & Go-Live</th>
                  <th scope="col" className="px-6 py-4 text-right">Prazo Total Médio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line bg-white text-ink-light">
                <tr className="hover:bg-surface/50">
                  <td className="px-6 py-4 font-semibold text-brand">Landing Page de Alta Conversão</td>
                  <td className="px-6 py-4 text-muted">24 horas</td>
                  <td className="px-6 py-4 text-muted">24 horas</td>
                  <td className="px-6 py-4 text-muted">24 horas</td>
                  <td className="px-6 py-4 font-bold text-accent text-right">2 a 3 dias úteis</td>
                </tr>
                <tr className="hover:bg-surface/50">
                  <td className="px-6 py-4 font-semibold text-brand">Site Institucional Corporativo</td>
                  <td className="px-6 py-4 text-muted">2 dias úteis</td>
                  <td className="px-6 py-4 text-muted">3 dias úteis</td>
                  <td className="px-6 py-4 text-muted">2 dias úteis</td>
                  <td className="px-6 py-4 font-bold text-accent text-right">5 a 7 dias úteis</td>
                </tr>
                <tr className="hover:bg-surface/50">
                  <td className="px-6 py-4 font-semibold text-brand">E-commerce / Catálogo Avançado</td>
                  <td className="px-6 py-4 text-muted">3 dias úteis</td>
                  <td className="px-6 py-4 text-muted">5 dias úteis</td>
                  <td className="px-6 py-4 text-muted">3 dias úteis</td>
                  <td className="px-6 py-4 font-bold text-accent text-right">10 a 12 dias úteis</td>
                </tr>
                <tr className="hover:bg-surface/50">
                  <td className="px-6 py-4 font-semibold text-brand">Aplicação Web Customizada</td>
                  <td className="px-6 py-4 text-muted">5 dias úteis</td>
                  <td className="px-6 py-4 text-muted">Sob escopo</td>
                  <td className="px-6 py-4 text-muted">Testes rigorosos</td>
                  <td className="px-6 py-4 font-bold text-accent text-right">15 a 25 dias úteis</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="bg-brand py-20 text-white" data-ab-id="cf-cta-secao">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl" data-ab-id="cf-cta-titulo">
            Pronto para iniciar o primeiro passo hoje mesmo?
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg" data-ab-id="cf-cta-desc">
            Nossa equipe de consultores entra em contato em minutos para entender o seu projeto e enviar o cronograma detalhado.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              to="/contato"
              className="inline-flex items-center justify-center rounded-xl bg-accent px-8 py-3.5 text-base font-semibold text-white shadow-soft transition-colors hover:bg-blue-500"
              data-ab-id="cf-cta-btn"
            >
              Fazer Diagnóstico Gratuito do Meu Site
              <ArrowRight className="ml-2 size-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
