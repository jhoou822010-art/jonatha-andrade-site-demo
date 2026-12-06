/** Dados gerais do site: nome, frase, contato e menu. O menu acompanha as páginas criadas. */
export const site = {
  name: 'Jonatha Andrade',
  tagline: 'Transforme suas ideias em uma presença digital profissional, moderna e de alto desempenho com Jonatha Andrade.',
  /** Contato do rodapé. Campo vazio não aparece. WhatsApp só com números, com DDD. */
  contact: {
    whatsapp: '43984539910',
    phone: '(43) 98453-9910',
    email: 'melojonatha037@gmail.com',
    address: 'Londrina - PR'
  },
  // ab:nav
  nav: [{ label: 'Início', path: '/' }, { label: 'Serviços', path: '/servicos' }, { label: 'Demonstrações', path: '/demonstracoes' }, { label: 'Plataforma', path: '/plataforma' }, { label: 'Como Funciona', path: '/como-funciona' }, { label: 'Diferenciais', path: '/diferenciais' }, { label: 'Contato', path: '/contato' }],
};
