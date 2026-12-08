import { useState } from 'react';
import { 
  MessageCircle, 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  Send, 
  Sparkles,
  Calendar,
  Lock
} from 'lucide-react';
import { site } from '../site';

export default function Contato() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'landing-page',
    budget: 'ate-3k',
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappHref = (digits: string) => {
    const d = digits.replace(/\D/g, '');
    return d ? `https://wa.me/${d.length <= 11 ? `55${d}` : d}?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20o%20AND%20Builder.` : '';
  };

  return (
    <main className="bg-surface text-ink" data-ab-id="contato-page">
      {/* Hero Contato */}
      <section className="relative overflow-hidden bg-brand py-20 text-white sm:py-24" data-ab-id="contato-hero">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/30 via-brand to-brand" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent/20 px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-200 uppercase ring-1 ring-accent/40" data-ab-id="contato-hero-badge">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Atendimento Consultivo Direto
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl max-w-4xl mx-auto" data-ab-id="contato-hero-title">
            Solicite seu orçamento e dê vida à sua presença digital
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-300 max-w-2xl mx-auto" data-ab-id="contato-hero-text">
            Nossa equipe técnica analisa sua demanda e envia uma proposta personalizada em menos de 2 horas úteis. Sem intermediários ou esperas burocráticas.
          </p>
        </div>
      </section>

      {/* Formulário + Informações */}
      <section className="py-20 sm:py-28" data-ab-id="contato-secao-principal">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Coluna da Esquerda: Canais Oficiais */}
            <div className="lg:col-span-5 flex flex-col justify-between" data-ab-id="contato-info-box">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-accent">Canais Oficiais</span>
                <h2 className="mt-2 font-display text-2xl font-bold text-brand sm:text-3xl">
                  Estamos prontos para atender você
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  Prefere conversar diretamente pelo WhatsApp ou agendar uma reunião de vídeo? Escolha o meio mais cômodo para a sua rotina.
                </p>

                <div className="mt-8 space-y-5" data-ab-id="contato-lista-canais">
                  {/* WhatsApp Direto */}
                  <a
                    href={whatsappHref(site.contact.whatsapp)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-soft"
                    data-ab-id="contato-canal-whatsapp"
                  >
                    <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
                      <MessageCircle className="size-6" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-brand text-base">WhatsApp Comercial</h3>
                      <p className="text-xs text-muted mt-0.5">Resposta média em menos de 10 minutos</p>
                      <span className="mt-2 inline-block text-sm font-bold text-emerald-600">
                        Iniciar Conversa Imediata →
                      </span>
                    </div>
                  </a>

                  {/* E-mail */}
                  <div className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5 shadow-sm text-black" data-ab-id="contato-canal-email">
                    <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <Mail className="size-6" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-brand text-base">E-mail Corporativo</h3>
                      <p className="text-xs text-muted mt-0.5">Para envio de editais e RFPs formais</p>
                      <a href={`mailto:${site.contact.email}`} className="mt-1 block text-sm font-semibold text-brand hover:text-accent">
                        {site.contact.email}
                      </a>
                    </div>
                  </div>

                  {/* Telefone & Horário */}
                  <div className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5 shadow-sm text-accent" data-ab-id="contato-canal-horario">
                    <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <Clock className="size-6" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-brand text-base">Horário de Atendimento</h3>
                      <p className="text-xs text-muted mt-0.5">Segunda a Sexta, das 09h às 18h30 (Brasília)</p>
                      <span className="mt-1 block text-sm font-semibold text-brand">
                        {site.contact.phone}
                      </span>
                    </div>
                  </div>

                  {/* Endereço */}
                  <div className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5 shadow-sm" data-ab-id="contato-canal-endereco">
                    <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                      <MapPin className="size-6" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-brand text-base">Sede Corporativa</h3>
                      <p className="text-xs text-muted mt-0.5">{site.contact.address}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Box de Garantia */}
              <div className="mt-8 rounded-2xl bg-brand/5 p-6 border border-brand/10" data-ab-id="contato-box-garantias">
                <div className="flex items-center gap-2 text-sm font-bold text-brand mb-2">
                  <ShieldCheck className="size-5 text-accent" />
                  <span>Garantia de Confidencialidade (NDA)</span>
                </div>
                <p className="text-xs leading-relaxed text-muted">
                  Seus dados e ideias de negócio são protegidos por acordo formal de sigilo e políticas estritas de proteção LGPD.
                </p>
              </div>
            </div>

            {/* Coluna da Direita: Formulário de Orçamento */}
            <div className="lg:col-span-7" data-ab-id="contato-form-col">
              <div className="rounded-2xl border border-line bg-white p-8 shadow-sm" data-ab-id="contato-form-card">
                <div className="mb-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-accent">Proposta Rápida</span>
                  <h3 className="text-2xl font-display font-bold text-brand mt-1">
                    Solicite seu Orçamento Personalizado
                  </h3>
                  <p className="text-sm text-muted mt-1">
                    Preencha as informações básicas do seu projeto para receber uma estimativa detalhada com escopo e prazos.
                  </p>
                </div>

                {submitted ? (
                  <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-8 text-center" data-ab-id="contato-sucesso-msg">
                    <span className="inline-flex size-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-4">
                      <CheckCircle2 className="size-8" />
                    </span>
                    <h4 className="font-display text-2xl font-bold text-emerald-900">
                      Solicitação Recebida com Sucesso!
                    </h4>
                    <p className="mt-3 text-sm text-emerald-800 leading-relaxed max-w-md mx-auto">
                      Obrigado pelo contato! Um dos nossos consultores técnicos já está analisando suas informações e entrará em contato via WhatsApp/E-mail dentro de instantes.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 inline-flex items-center justify-center rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                    >
                      Enviar Outra Mensagem
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" data-ab-id="contato-form">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                          Nome Completo *
                        </label>
                        <input
                          type="text"
                          id="name"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Ex: Carlos Silva"
                          className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:bg-white focus:text-ink-light focus:outline-none"
                          data-ab-id="contato-input-nome"
                        />
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                          WhatsApp / Telefone *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="(11) 99999-9999"
                          className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:bg-white focus:text-ink-light focus:outline-none"
                          data-ab-id="contato-input-telefone"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                          E-mail Profissional *
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="carlos@empresa.com.br"
                          className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:bg-white focus:text-ink-light focus:outline-none"
                          data-ab-id="contato-input-email"
                        />
                      </div>

                      <div>
                        <label htmlFor="service" className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                          Tipo de Projeto Desejado *
                        </label>
                        <select
                          id="service"
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink focus:border-accent focus:bg-white focus:text-ink-light focus:outline-none"
                          data-ab-id="contato-select-servico"
                        >
                          <option value="landing-page">Landing Page de Alta Conversão</option>
                          <option value="site-institucional">Site Institucional Corporativo</option>
                          <option value="ecommerce">E-commerce / Loja Virtual</option>
                          <option value="aplicacao">Aplicação Web Customizada</option>
                          <option value="seo">SEO & Otimização de Performance</option>
                          <option value="design-system">Identidade & Design System</option>
                          <option value="hospedagem">Hospedagem & Suporte Gerenciado</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="budget" className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                        Expectativa de Investimento
                      </label>
                      <select
                        id="budget"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink focus:border-accent focus:bg-white focus:text-ink-light focus:outline-none"
                        data-ab-id="contato-select-investimento"
                      >
                        <option value="ate-3k">Até R$ 3.000 (Projetos ágeis)</option>
                        <option value="3k-7k">De R$ 3.000 a R$ 7.000 (Portais corporativos)</option>
                        <option value="7k-15k">De R$ 7.000 a R$ 15.000 (E-commerces e sistemas)</option>
                        <option value="acima-15k">Acima de R$ 15.000 (Aplicações enterprise)</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="description" className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                        Conte-nos um pouco sobre o seu objetivo
                      </label>
                      <textarea
                        id="description"
                        rows={4}
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Ex: Somos uma consultoria médica e precisamos renovar nosso site institucional para captar mais pacientes particulares via Google e WhatsApp..."
                        className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:bg-white focus:text-ink-light focus:outline-none"
                        data-ab-id="contato-textarea-desc"
                      />
                    </div>

                    <div className="flex items-center gap-2 text-xs text-muted">
                      <Lock className="size-4 text-brand shrink-0" />
                      <span>Prometemos não enviar spam. Seus dados são confidenciais.</span>
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center rounded-xl bg-accent py-4 text-base font-semibold text-white shadow-soft transition-all duration-200 hover:bg-blue-500 hover:shadow-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      data-ab-id="contato-btn-enviar"
                    >
                      Enviar Solicitação de Orçamento
                      <Send className="ml-2 size-5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
