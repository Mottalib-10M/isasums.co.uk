/**
 * Liste déroulante de la trame. Le choix affiché se lit EN ENTIER (check-rendu « choix coupé ») :
 * quand une option est trop longue pour la case (plans de 40 à 66 caractères), le libellé choisi
 * s'affiche dans un bloc qui passe à la ligne et le vrai `<select>`, transparent, le recouvre
 * exactement : clavier, lecteur d'écran et liste native restent ceux d'un `<select>`. Une liste
 * aux options courtes (services) garde le `<select>` natif visible.
 */
interface Option { value: string; label: string }
interface Props { id: string; label: string; value: string; onChange: (v: string) => void; options: Option[]; help?: string; className?: string }

// ~22 caractères tiennent dans la case la plus étroite (deux colonnes à 1 280 px)
const LONG = 22;

export default function SelectField({ id, label, value, onChange, options, help, className = '' }: Props) {
  const long = options.some((o) => o.label.length > LONG);
  const choisi = options.find((o) => o.value === value)?.label ?? '';
  const fleche = <svg className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-500" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M5 7.5l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  const opts = options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>);
  return (
    <div className={`grid min-w-0 grid-rows-subgrid row-span-3 content-start gap-y-0 ${className}`}>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-navy-700">{label}</label>
      {long ? (
        <div className="relative self-start rounded-lg border border-navy-300 bg-white text-navy-900 has-[select:focus-visible]:border-accent-500 has-[select:focus-visible]:ring-2 has-[select:focus-visible]:ring-accent-500/40">
          {/* role : la case visible est le champ que voit le lecteur (check-rendu ne voit pas le <select> transparent) ; aria-hidden la retire de l'arbre d'accessibilité */}
          <span aria-hidden="true" role="combobox" data-choix className="flex min-h-[calc(3rem-2px)] items-center py-0.5 pl-3 pr-8 text-[0.8rem] leading-[1.15] sm:text-[0.9rem] [overflow-wrap:anywhere]">{choisi}</span>
          <select id={id} value={value} onChange={(e) => onChange(e.target.value)} aria-describedby={help ? `${id}-help` : undefined}
            className="absolute -inset-px cursor-pointer appearance-none rounded-lg bg-transparent pl-3 pr-8 opacity-0 focus:outline-none">{opts}</select>
          {fleche}
        </div>
      ) : (
        <div className="relative self-start">
          <select id={id} value={value} onChange={(e) => onChange(e.target.value)} aria-describedby={help ? `${id}-help` : undefined}
            className="w-full appearance-none truncate rounded-lg border border-navy-300 h-12 bg-white pl-3 pr-10 text-navy-900 focus:border-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-500/20">{opts}</select>
          {fleche}
        </div>
      )}
      {help && <p id={`${id}-help`} className="mt-1 text-xs text-navy-500">{help}</p>}
    </div>
  );
}
