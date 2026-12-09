import brand from '../brand.json';

/** Marca do negócio com o SVG exato exigido e o texto formatado (AND em branco, Builder em #00a86b). */
export function BrandMark({ name }: { name: string }) {
  const displayName = name || 'AND Builder';
  const [firstWord, ...restWords] = displayName.split(' ');
  const rest = restWords.join(' ');

  if (brand.logo) {
    return (
      <span className="inline-flex items-center gap-2.5">
        <img src={brand.logo} alt={name} className="block h-9 w-auto max-w-[200px] object-contain" />
        <span className="inline-flex items-center tracking-tight font-display font-bold">
          <span className="text-white">{firstWord}</span>
          {rest && <span style={{ color: '#00a86b', marginLeft: '0.35rem' }}>{rest}</span>}
        </span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        viewBox="0 0 512 512"
        className="h-8 w-8 shrink-0"
        style={{ height: '32px', width: '32px' }}
        aria-hidden="true"
      >
        <rect x="16" y="16" width="480" height="480" rx="116" fill="#0B192C" stroke="#00a86b" strokeOpacity=".5" strokeWidth="6"/>
        <path d="M206 122V318a60 60 0 0 1-120 0v-30" fill="none" stroke="#fff" strokeWidth="44" strokeLinecap="round"/>
        <path d="M296 392L366 132L436 392" fill="none" stroke="#00a86b" strokeWidth="44" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M324 312H408" stroke="#00a86b" strokeWidth="36" strokeLinecap="round"/>
        <circle cx="448" cy="106" r="13" fill="#5ED2FF"/>
      </svg>
      <span className="inline-flex items-center tracking-tight font-display font-bold">
        <span className="text-white">{firstWord}</span>
        {rest && <span style={{ color: '#00a86b', marginLeft: '0.35rem' }}>{rest}</span>}
      </span>
    </span>
  );
}
