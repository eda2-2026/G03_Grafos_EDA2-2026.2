import { useEffect, useMemo, useState } from 'react'
import {
  COURSES,
  INITIAL_PLAN,
  SELECTED_DEFAULT,
  SEMESTERS,
  TOTAL_CREDITS,
  byId,
  getStatus,
  normalize,
  type Status,
} from './data'
import { CourseCard } from './components/CourseCard'
import { Graph } from './components/Graph'
import { Header, type ViewMode } from './components/Header'
import { Inspector } from './components/Inspector'
import { PlanningPanel, type StatusFilter } from './components/planningPanel'
import { IconSpark } from './components/icons'
import { ordenarTopologicamente } from './algoritmos/ordenacaoTopologica'
import { grafoDisciplinas } from './grafo'
import { ordenarTopologicamente } from './algoritmos/ordenacaoTopologica'
import { grafoDisciplinas } from './grafo'
import { CourseCard } from './components/CourseCard'

export default function App() {
  const [view, setView] = useState<ViewMode>('graph')
  const [selectedId, setSelectedId] = useState(SELECTED_DEFAULT)
  const [plan, setPlan] = useState<string[]>(INITIAL_PLAN)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<StatusFilter>('all')
  const [types, setTypes] = useState({ required: true, optional: true })
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 4200)
    return () => clearTimeout(id)
  }, [toast])

  const planned = useMemo(() => new Set(plan), [plan])
  const statuses = useMemo(
    () => Object.fromEntries(COURSES.map((c) => [c.id, getStatus(c, planned)])) as Record<string, Status>,
    [planned],
  )

  const counts = useMemo(() => {
    const v = Object.values(statuses)
    return {
      all: v.length,
      done: v.filter((s) => s === 'done').length,
      available: v.filter((s) => s === 'available' || s === 'planned').length,
      blocked: v.filter((s) => s === 'blocked').length,
    } as Record<StatusFilter, number>
  }, [statuses])

  const dimmedIds = useMemo(() => {
    const q = normalize(query.trim())
    const out = new Set<string>()
    COURSES.forEach((c) => {
      const s = statuses[c.id]
      const okQ = !q || normalize(c.title).includes(q) || normalize(c.id).includes(q)
      const okS = filter === 'all' || (filter === 'available' ? s === 'available' || s === 'planned' : s === filter)
      const okT = c.optional ? types.optional : types.required
      if (!(okQ && okS && okT)) out.add(c.id)
    })
    return out
  }, [query, filter, types, statuses])

  const semesterCredits = SEMESTERS.map((_, i) => COURSES.filter((c) => c.sem === i).reduce((s, c) => s + c.credits, 0))

  const doneCredits = COURSES.filter((c) => statuses[c.id] === 'done').reduce((s, c) => s + c.credits, 0)

  const conflicts = useMemo(() => {
    const out: [string, string][] = []
    for (let i = 0; i < plan.length; i++)
      for (let j = i + 1; j < plan.length; j++) {
        const a = byId[plan[i]].slots ?? []
        const b = byId[plan[j]].slots ?? []
        if (a.some((s) => b.includes(s))) out.push([plan[i], plan[j]])
      }
    return out
  }, [plan])

  const topological = useMemo(
    () => ordenarTopologicamente(grafoDisciplinas),
    [],
  )

  const togglePlan = (id: string) =>
    setPlan((p) => (p.includes(id) ? p.filter((x) => x !== id) : statuses[id] === 'available' ? [...p, id] : p))

  const simulate = () => {
    const unlocked = COURSES.filter(
      (c) => !c.done && !planned.has(c.id) && c.prereqs.every((p) => byId[p].done || planned.has(p)) && c.prereqs.some((p) => planned.has(p)),
    )
    const credits = plan.reduce((s, id) => s + byId[id].credits, 0)
    setToast(
      `Simulação: ao concluir ${credits} créditos, ${unlocked.length} ${unlocked.length === 1 ? 'disciplina será desbloqueada' : 'disciplinas serão desbloqueadas'}${
        unlocked.length ? ` (${unlocked.map((c) => c.title).join(', ')})` : ''
      }.`,
    )
  }

  const selected = byId[selectedId]
  const sel = (id: string) => setSelectedId(id)

  return (
    <div className="flex h-screen min-w-[1280px] flex-col bg-canvas">
      <Header view={view} onView={setView} onSimulate={simulate} doneCredits={doneCredits} totalCredits={TOTAL_CREDITS} />
      <div className="flex min-h-0 flex-1">
        <PlanningPanel
          query={query}
          onQuery={setQuery}
          filter={filter}
          onFilter={setFilter}
          counts={counts}
          types={types}
          onTypes={setTypes}
          plan={plan}
          onRemove={(id) => setPlan((p) => p.filter((x) => x !== id))}
          onSelect={sel}
          selectedId={selectedId}
          conflicts={conflicts}
        />

        <main className="relative min-w-0 flex-1">
          {view === 'graph' ? (
            <Graph
              statuses={statuses}
              selectedId={selectedId}
              dimmedIds={dimmedIds}
              onSelect={sel}
              semesterCredits={semesterCredits}
            />
          ) : view === 'grid' ? (
            <div className="thin-scroll grid h-full auto-cols-[180px] grid-flow-col items-start gap-3 overflow-auto p-5">
              {SEMESTERS.map((s, i) => (
                <section key={s} className="flex flex-col gap-2.5 rounded-2xl border border-slate-200/80 bg-white/60 p-3">
                  <div className="flex items-center justify-between px-0.5 pb-1">
                    <h3 className="text-[12.5px] font-semibold text-slate-700">{s}</h3>
                    <span className="text-[11px] font-medium tabular-nums text-slate-400">{semesterCredits[i]} cr</span>
                  </div>
                  {COURSES.filter((c) => c.sem === i).map((c) => (
                    <CourseCard
                      key={c.id}
                      course={c}
                      status={statuses[c.id]}
                      selected={c.id === selectedId}
                      dimmed={dimmedIds.has(c.id)}
                      onSelect={() => sel(c.id)}
                      className="h-[96px] w-full"
                    />
                  ))}
                </section>
              ))}
            </div>
          ) : (
            <div className="thin-scroll h-full overflow-auto p-5">
              <div className="mx-auto max-w-[900px]">
                <div className="mb-4 flex items-end justify-between">
                  <div>
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.07em] text-slate-400">Algoritmo Kahn</p>
                    <h2 className="mt-1 text-[18px] font-semibold text-slate-900">Ordem topológica das disciplinas</h2>
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-[11.5px] font-semibold ${topological.possuiCiclo ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'}`}>
                    {topological.possuiCiclo ? 'Ciclo detectado' : `${topological.ordem.length} disciplinas ordenadas`}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {topological.ordem.map((id, index) => {
                    const course = byId[id]
                    const status = statuses[id]
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => sel(id)}
                        className={`flex items-center gap-3 rounded-xl border bg-white px-3 py-2.5 text-left transition-colors ${
                          id === selectedId ? 'border-slate-400 shadow-sm' : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-slate-100 text-[12px] font-semibold tabular-nums text-slate-600">
                          {index + 1}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[13px] font-semibold text-slate-900">{course.title}</span>
                          <span className="block text-[11px] tabular-nums text-slate-500">{course.id} · nível {topological.niveis.get(id) ?? 0}</span>
                        </span>
                        <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10.5px] font-semibold text-slate-600">
                          {status === 'done' ? 'Concluída' : status === 'planned' ? 'Planejada' : status === 'available' ? 'Disponível' : 'Bloqueada'}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          {toast && (
            <div className="toast-in absolute bottom-20 left-1/2 flex max-w-[620px] -translate-x-1/2 items-start gap-2.5 rounded-xl bg-slate-900 px-4 py-3 text-[13px] leading-snug text-white shadow-xl">
              <IconSpark size={15} className="mt-0.5 shrink-0 text-emerald-400" />
              {toast}
            </div>
          )}
        </main>

        <Inspector course={selected} statuses={statuses} onSelect={sel} onTogglePlan={() => togglePlan(selectedId)} />
      </div>
    </div>
  )
}
