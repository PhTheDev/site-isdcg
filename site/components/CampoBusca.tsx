// Formulário GET simples: funciona sem JavaScript e leva a /busca?q=...
export default function CampoBusca({ className = "", valorInicial = "", aoEnviar }: { className?: string; valorInicial?: string; aoEnviar?: () => void }) {
  return (
    <form action="/busca" role="search" onSubmit={aoEnviar} className={`relative ${className}`}>
      <label htmlFor="campo-busca" className="sr-only">
        Buscar no site
      </label>
      <svg className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-navy/50" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5" />
      </svg>
      <input
        id="campo-busca"
        name="q"
        type="search"
        defaultValue={valorInicial}
        placeholder="Buscar no site"
        maxLength={100}
        autoComplete="off"
        className="w-full rounded-full border border-navy/20 bg-white py-2 pr-4 pl-9 text-sm text-ink placeholder:text-navy/50 focus:border-gold focus:ring-2 focus:ring-gold/40 focus:outline-none"
      />
    </form>
  );
}
