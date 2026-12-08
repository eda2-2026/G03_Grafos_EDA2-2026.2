import { byId, type Status } from '../data'
import { IconAlert, IconCheck, IconSearch, IconX } from './icons'

export type StatusFilter = 'all' | 'done' | 'available' | 'blocked'

const PILLS: { id: StatusFilter; label: string }[] = [
  { id: 'all', label: 'Todas' },
  { id: 'done', label: 'Concluídas' },
  { id: 'available', label: 'Disponíveis' },
  { id: 'blocked', label: 'Bloqueadas' },
]

export function Sidebar({
  query,
  onQuery,
  filter,
  onFilter,
  counts,
  types,
  onTypes,
  plan,
  onRemove,
  onSelect,
  selectedId,
  conflicts,
}: {
  query: string
  onQuery: (v: string) => void
  filter: StatusFilter
  onFilter: (f: StatusFilter) => void
  counts: Record<StatusFilter, number>
  types: { required: boolean; optional: boolean }
  onTypes: (t: { required: boolean; optional: boolean }) => void
  plan: string[]
  onRemove: (id: string) => void
  onSelect: (id: string) => void
  selectedId: string
  conflicts: [string, string][]
}) {
  const total = plan.reduce((s, id) => s + byId[id].credits, 0)
  return (
    <aside className="flex w-[280px] shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="thin-scroll flex-1 overflow-y-auto px-4 py-4">
        <label className="relative block">
          <IconSearch size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Buscar disciplina ou código..."
            className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-[13px] outline-none transition focus:border-blue-500 focus:bg-white focus:ring-[3px] focus:ring-blue-500/15"
          />
        </label>

        <SectionTitle>Status</SectionTitle>
        <div className="flex flex-wrap gap-1.5">
          {PILLS.map((p) => {
            const on = filter === p.id
            return (
              <button
                key={p.id}
                onClick={() => onFilter(p.id)}
                className={`flex h-7 items-center gap-1.5 rounded-full border px-2.5 text-[12px] font-medium transition-colors ${
                  on ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {p.label}
                <span className={`text-[10.5px] tabular-nums ${on ? 'text-slate-300' : 'text-slate-400'}`}>{counts[p.id]}</span>
              </button>
            )
          })}
        </div>

        <SectionTitle>Tipo</SectionTitle>
        <div className="flex flex-col gap-1">
          <Check label="Obrigatórias" checked={types.required} onChange={(v) => onTypes({ ...types, required: v })} />
          <Check label="Optativas" checked={types.optional} onChange={(v) => onTypes({ ...types, optional: v })} />
        </div>

        <div className="-mx-4 my-5 h-px bg-slate-200" />

        <div className="flex items-center justify-between">
          <h2 className="text-[13px] font-semibold tracking-tight text-slate-900">Planejamento do Próximo Semestre</h2>
        </div>
        <ul className="mt-3 flex flex-col gap-2">
          {plan.map((id) => {
            const c = byId[id]
            return (
              <li key={id}>
                <div
                  className={`group flex items-center gap-2.5 rounded-[10px] border bg-white py-2 pl-3 pr-2 transition-colors ${
                    selectedId === id ? 'border-slate-400' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className="h-8 w-[3px] shrink-0 rounded-full bg-blue-600" />
                  <button onClick={() => onSelect(id)} className="min-w-0 flex-1 text-left">
                    <div className="truncate text-[12.5px] font-semibold text-slate-900">{c.title}</div>
                    <div className="text-[10.5px] tabular-nums text-slate-500">{c.id}</div>
                  </button>
                  <span className="rounded-md bg-blue-50 px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-blue-700">{c.credits} cr</span>
                  <button
                    aria-label={`Remover ${c.title}`}
                    onClick={() => onRemove(id)}
                    className="grid size-6 place-items-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  >
                    <IconX size={13} />
                  </button>
                </div>
              </li>
            )
          })}
          {plan.length === 0 && (
            <li className="rounded-[10px] border border-dashed border-slate-300 px-3 py-5 text-center text-[12px] text-slate-500">
              Selecione disciplinas disponíveis no grafo para planejar o semestre.
            </li>
          )}
        </ul>
      </div>

      <div className="border-t border-slate-200 bg-slate-50/70 px-4 py-3">
        <div className="flex items-center justify-between text-[13px]">
          <span className="font-semibold text-slate-900">
            Total: <span className="tabular-nums">{total} créditos</span>
          </span>
        </div>
        {conflicts.length === 0 ? (
          <div className="mt-1 flex items-center gap-1.5 text-[12px] font-medium text-emerald-700">
            <span className="grid size-4 place-items-center rounded-full bg-emerald-500 text-white"><IconCheck size={10} strokeWidth={3.5} /></span>
            Sem choque de horário
          </div>
        ) : (
          <div className="mt-1 flex items-start gap-1.5 text-[12px] font-medium text-red-600">
            <IconAlert size={14} className="mt-px shrink-0" />
            <span>Choque de horário: {conflicts.map(([a, b]) => `${byId[a].title} × ${byId[b].title}`).join('; ')}</span>
          </div>
        )}
      </div>
    </aside>
  )
}

function SectionTitle({ children }: { children: string }) {
  return <h3 className="mb-2 mt-5 text-[10.5px] font-semibold uppercase tracking-[0.07em] text-slate-400">{children}</h3>
}

function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 rounded-md px-1 py-1 text-[13px] text-slate-700 hover:bg-slate-50">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span className="grid size-4 place-items-center rounded-[5px] border border-slate-300 bg-white text-white transition peer-checked:border-blue-600 peer-checked:bg-blue-600 peer-focus-visible:ring-[3px] peer-focus-visible:ring-blue-500/25">
        {checked && <IconCheck size={11} strokeWidth={3.5} />}
      </span>
      {label}
    </label>
  )
}

export type { Status }
