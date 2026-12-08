import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { site } from '../site';
import { BrandMark } from './BrandMark';

const whatsappHref = (digits: string) => {
  const d = digits.replace(/\D/g, '');
  return d ? `https://wa.me/${d.length <= 11 ? `55${d}` : d}` : '';
};

/** Rodapé completo: marca e frase, menu, contato (só o que estiver preenchido) e direitos. */
export function Footer() {
  const { whatsapp, phone, email, address } = site.contact;
  const hasContact = Boolean(whatsapp || phone || email || address);
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-white" data-ab-id="footer">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[2fr_1fr_1fr] lg:px-8">
        <div className="flex flex-col gap-3" data-ab-id="footer-marca">
          <span className="font-display text-xl font-bold tracking-tight text-brand">
            <span className="inline-flex items-center gap-2.5">
              <svg
                viewBox="0 0 512 512"
                className="h-10 w-10 shrink-0"
                style={{ height: '40px', width: '40px' }}
                aria-hidden="true"
              >
                <rect x="16" y="16" width="480" height="480" rx="116" fill="#0B192C" stroke="#00A8FF" strokeOpacity=".5" strokeWidth="6"/>
                <path d="M206 122V318a60 60 0 0 1-120 0v-30" fill="none" stroke="#fff" strokeWidth="44" strokeLinecap="round"/>
                <path d="M296 392L366 132L436 392" fill="none" stroke="#00A8FF" strokeWidth="44" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M324 312H408" stroke="#00A8FF" strokeWidth="36" strokeLinecap="round"/>
                <circle cx="448" cy="106" r="13" fill="#5ED2FF"/>
              </svg>
              <span className="inline-flex items-center tracking-tight font-display font-bold">
                <span className="text-white">AND</span>
                <span style={{ color: '#00A8FF', marginLeft: '0.35rem' }}>Builder</span>
              </span>
            </span>
          </span>
          <p className="max-w-sm text-sm leading-relaxed text-black bg-brand-contrast" data-ab-id="footer-frase">
            {site.tagline}
          </p>
        </div>
        <div className="flex flex-col gap-3 text-black bg-brand-contrast" data-ab-id="footer-menu">
          <p className="text-xs font-semibold tracking-wider text-ink uppercase">Navegação</p>
          <ul className="flex flex-col gap-2 text-sm">
            {site.nav.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className="text-muted transition-colors hover:text-brand"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
        {hasContact && (
          <div className="flex flex-col gap-3 text-black bg-brand-contrast" data-ab-id="footer-contato">
            <p className="text-xs font-semibold tracking-wider text-ink uppercase">Contato</p>
            <ul className="flex flex-col gap-2 text-sm text-muted">
              {whatsapp && (
                <li>
                  <a
                    href={whatsappHref(whatsapp)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-brand"
                  >
                    <MessageCircle aria-hidden="true" className="size-4" />
                    WhatsApp
                  </a>
                </li>
              )}
              {phone && (
                <li>
                  <a
                    href={`tel:${phone.replace(/[^\d+]/g, '')}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-brand"
                  >
                    <Phone aria-hidden="true" className="size-4" />
                    {phone}
                  </a>
                </li>
              )}
              {email && (
                <li>
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-brand"
                  >
                    <Mail aria-hidden="true" className="size-4" />
                    {email}
                  </a>
                </li>
              )}
              {address && (
                <li className="inline-flex items-start gap-2">
                  <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                  {address}
                </li>
              )}
            </ul>
          </div>
        )}
      </div>
      <div className="border-t border-line">
        <div
          className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-xs text-black sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 bg-brand-contrast"
          data-ab-id="footer-text"
        >
          <span>
            © {year} AND  Builder. Marca registrada. Todos os direitos reservados. Site criado com AND  Builder.
          </span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted/80" data-ab-id="footer-creditos">
            <span>Fotos por</span>
            <a href="https://unsplash.com/@teamnocoloco?utm_source=andrade_builder_ai&utm_medium=referral" target="_blank" rel="noreferrer" className="underline hover:text-brand">Team Nocoloco</a>,
            <a href="https://unsplash.com/@lukechesser?utm_source=andrade_builder_ai&utm_medium=referral" target="_blank" rel="noreferrer" className="underline hover:text-brand">Luke Chesser</a>,
            <a href="https://unsplash.com/@cgower?utm_source=andrade_builder_ai&utm_medium=referral" target="_blank" rel="noreferrer" className="underline hover:text-brand">Christopher Gower</a>,
            <a href="https://unsplash.com/@silverkblack?utm_source=andrade_builder_ai&utm_medium=referral" target="_blank" rel="noreferrer" className="underline hover:text-brand">Vitaly Gariev</a>,
            <a href="https://unsplash.com/@danielkorpai?utm_source=andrade_builder_ai&utm_medium=referral" target="_blank" rel="noreferrer" className="underline hover:text-brand">Daniel Korpai</a>
            <span>no</span>
            <a href="https://unsplash.com/?utm_source=andrade_builder_ai&utm_medium=referral" target="_blank" rel="noreferrer" className="underline hover:text-brand">Unsplash</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
