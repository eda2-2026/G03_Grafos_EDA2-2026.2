import { IconChevronDown, IconGraph, IconGrid, IconSpark } from './icons'

export type ViewMode = 'graph' | 'grid' | 'topological'

export function Header({
  view,
  onView,
  onSimulate,
  doneCredits,
  totalCredits,
}: {
  view: ViewMode
  onView: (v: ViewMode) => void
  onSimulate: () => void
  doneCredits: number
  totalCredits: number
}) {
  const pct = Math.round((doneCredits / totalCredits) * 100)
  return (
    <header className="flex h-16 shrink-0 items-center gap-6 border-b border-slate-200 bg-white px-5">
      <div className="flex items-center gap-2.5">
        <div className="grid size-8 place-items-center rounded-[9px] bg-slate-900 text-white shadow-sm">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="5.5" cy="6" r="2.2" fill="currentColor" />
            <circle cx="5.5" cy="18" r="2.2" fill="currentColor" />
            <circle cx="18.5" cy="12" r="2.2" fill="#34d399" stroke="#34d399" />
            <path d="M7.5 7 16.5 11M7.5 17l9-4" />
          </svg>
        </div>
        <span className="text-[16px] font-semibold tracking-[-0.02em]">GrafoGrade</span>
      </div>

      <span className="h-6 w-px bg-slate-200" />

      <button
        type="button"
        className="flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white pl-3 pr-2.5 text-left transition-colors hover:bg-slate-50"
      >
        <span className="flex flex-col leading-none">
          <span className="text-[9.5px] font-medium uppercase tracking-[0.06em] text-slate-400">Curso</span>
          <span className="mt-0.5 text-[13px] font-semibold text-slate-900">Engenharia de Software</span>
        </span>
        <IconChevronDown size={15} className="ml-1 text-slate-400" />
      </button>

      <div className="flex shrink-0 whitespace-nowrap rounded-[10px] bg-slate-100 p-0.5" role="tablist" aria-label="Modo de visualização">
        {(
          [
            ['graph', 'Visualização em Grafo', IconGraph],
            ['grid', 'Grade Semestral', IconGrid],
            ['topological', 'Ordenação Topológica', IconGraph],
          ] as const
        ).map(([id, label, Icon]) => (
          <button
            key={id}
            role="tab"
            aria-selected={view === id}
            onClick={() => onView(id)}
            className={`flex h-8 items-center gap-1.5 rounded-lg px-3 text-[13px] font-medium transition-all ${
              view === id ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.12)]' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Icon size={14} />
            {label}
          </button>
        ))}
      </div>

      <div className="ml-auto flex w-[300px] min-w-[220px] shrink flex-col gap-1.5">
        <div className="flex items-baseline justify-between text-[12px]">
          <span className="text-slate-500">
            <b className="font-semibold tabular-nums text-slate-900">{doneCredits} / {totalCredits}</b> créditos concluídos
          </span>
          <span className="font-semibold tabular-nums text-emerald-600">({pct}%)</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <button
        type="button"
        onClick={onSimulate}
        className="flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-[10px] bg-blue-600 px-4 text-[13.5px] font-semibold text-white shadow-[0_1px_2px_rgba(37,99,235,0.4),inset_0_1px_0_rgba(255,255,255,0.18)] transition-colors hover:bg-blue-700 active:bg-blue-800"
      >
        <IconSpark size={15} />
        Simular Próximo Semestre
      </button>
    </header>
  )
}
