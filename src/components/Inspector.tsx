import { COURSES, STATUS_LABEL, byId, type Course, type Status } from '../data'
import { IconBook, IconCalendar, IconCheck, IconClock, IconLock } from './icons'
import { useMemo } from 'react'
import { grafoDisciplinas } from '../grafo'
import { obterPrerequisitosDFS } from '../algoritmos/dfs'

const PILL: Record<Status, string> = {
  done: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  planned: 'bg-blue-50 text-blue-700 ring-blue-200',
  available: 'bg-white text-slate-700 ring-slate-300',
  blocked: 'bg-slate-100 text-slate-500 ring-slate-200',
}

function StatusPill({ status, label }: { status: Status; label?: string }) {
  const Icon = status === 'done' ? IconCheck : status === 'planned' ? IconCalendar : status === 'blocked' ? IconLock : null
  return (
    <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${PILL[status]}`}>
      {Icon && <Icon size={11} strokeWidth={2.5} />}
      {label ?? STATUS_LABEL[status]}
    </span>
  )
}

export function Inspector({
  course,
  statuses,
  onSelect,
  onTogglePlan,
}: {
  course: Course
  statuses: Record<string, Status>
  onSelect: (id: string) => void
  onTogglePlan: () => void
}) {
  const status = statuses[course.id]
  const unlocks = COURSES.filter((c) => c.prereqs.includes(course.id))
  const missing = course.prereqs.filter((p) => !byId[p].done)
  const prerequisitosIndiretos = useMemo(() => {
  const diretos = new Set(course.prereqs)

  return obterPrerequisitosDFS(grafoDisciplinas, course.id).filter(
    (id) => !diretos.has(id),
  )
}, [course.id, course.prereqs])

  const cta =
    status === 'planned'
      ? { label: 'Remover do Próximo Semestre', disabled: false, style: 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50' }
      : status === 'available'
        ? { label: 'Adicionar ao Próximo Semestre', disabled: false, style: 'bg-blue-600 text-white hover:bg-blue-700 shadow-[0_1px_2px_rgba(37,99,235,0.4),inset_0_1px_0_rgba(255,255,255,0.18)]' }
        : status === 'done'
          ? { label: 'Disciplina concluída', disabled: true, style: 'bg-slate-100 text-slate-400' }
          : { label: 'Pré-requisitos pendentes', disabled: true, style: 'bg-slate-100 text-slate-400' }

  return (
    <aside className="flex w-[320px] shrink-0 flex-col border-l border-slate-200 bg-white">
      <div className="thin-scroll flex-1 overflow-y-auto">
        <div className="border-b border-slate-200 px-5 pb-5 pt-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.07em] text-slate-400">Disciplina selecionada</span>
            <StatusPill status={status} />
          </div>
          <h2 className="text-[20px] font-semibold leading-tight tracking-[-0.02em] text-slate-900">{course.title}</h2>
          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] text-slate-500">
            <span className="font-medium tabular-nums text-slate-700">{course.id}</span>
            <Dot />
            <span>{course.credits} Créditos</span>
            <Dot />
            <span>{course.optional ? 'Optativa' : 'Obrigatória'}</span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Meta icon={<IconBook size={13} />} label="Período" value={`${course.sem + 1}º semestre`} />
            <Meta icon={<IconClock size={13} />} label="Horário" value={course.slots ? course.slots.join(' · ') : '—'} />
          </div>
        </div>

        <section className="border-b border-slate-200 px-5 py-5">
          <H>Resumo da Ementa</H>
          <p className="text-[13px] leading-relaxed text-slate-600">{course.ementa}</p>
        </section>

        <section className="border-b border-slate-200 px-5 py-5">
          <H count={course.prereqs.length}>Pré-requisitos Diretos</H>
          {course.prereqs.length === 0 ? (
            <p className="text-[13px] text-slate-500">Sem pré-requisitos.</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {course.prereqs.map((id) => (
                <Row key={id} course={byId[id]} status={statuses[id]} onSelect={onSelect} accent="bg-emerald-500" />
              ))}
            </ul>
          )}
          
        </section>
          <section className="border-b border-slate-200 px-5 py-5">
          <H count={prerequisitosIndiretos.length}>
            Pré-requisitos Indiretos — DFS
          </H>

          {prerequisitosIndiretos.length === 0 ? (
            <p className="text-[13px] text-slate-500">
              Sem pré-requisitos indiretos.
            </p>
          ) : (
            <ul className="flex flex-col gap-2">
              {prerequisitosIndiretos.map((id) => (
                <Row
                  key={id}
                  course={byId[id]}
                  status={statuses[id]}
                  onSelect={onSelect}
                  accent="bg-emerald-500"
                />
              ))}
            </ul>
          )}
        </section>

        <section className="px-5 py-5">
          <H count={unlocks.length}>Desbloqueia</H>
          {unlocks.length === 0 ? (
            <p className="text-[13px] text-slate-500">Nenhuma disciplina depende desta.</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {unlocks.map((c) => {
                const other = c.prereqs.filter((p) => p !== course.id && !byId[p].done)
                return (
                  <Row
                    key={c.id}
                    course={c}
                    status={statuses[c.id]}
                    onSelect={onSelect}
                    accent="bg-blue-600"
                    hint={other.length ? `Também requer ${other.map((p) => byId[p].title).join(', ')}` : undefined}
                  />
                )
              })}
            </ul>
          )}
        </section>
      </div>

      <div className="border-t border-slate-200 bg-white p-4">
        <button
          type="button"
          disabled={cta.disabled}
          onClick={onTogglePlan}
          className={`flex h-10 w-full items-center justify-center gap-2 rounded-[10px] text-[13.5px] font-semibold transition-colors disabled:cursor-not-allowed ${cta.style}`}
        >
          {status === 'available' && <span className="text-[16px] leading-none">+</span>}
          {cta.label}
        </button>
        {missing.length > 0 && status === 'blocked' && (
          <p className="mt-2 text-center text-[11.5px] text-slate-500">Conclua {missing.map((m) => byId[m].title).join(' e ')} primeiro.</p>
        )}
      </div>
    </aside>
  )
}

function Dot() {
  return <span className="size-[3px] rounded-full bg-slate-300" />
}

function H({ children, count }: { children: string; count?: number }) {
  return (
    <h3 className="mb-3 flex items-center gap-2 text-[13px] font-semibold tracking-tight text-slate-900">
      {children}
      {count !== undefined && <span className="rounded-full bg-slate-100 px-1.5 text-[11px] font-medium tabular-nums text-slate-500">{count}</span>}
    </h3>
  )
}

function Meta({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50/60 px-2.5 py-2">
      <div className="flex items-center gap-1 text-[10.5px] font-medium text-slate-400">{icon}{label}</div>
      <div className="mt-0.5 truncate text-[12.5px] font-semibold text-slate-800" title={value}>{value}</div>
    </div>
  )
}

function Row({
  course,
  status,
  onSelect,
  accent,
  hint,
}: {
  course: Course
  status: Status
  onSelect: (id: string) => void
  accent: string
  hint?: string
}) {
  return (
    <li>
      <button
        onClick={() => onSelect(course.id)}
        className="flex w-full items-center gap-3 rounded-[10px] border border-slate-200 bg-white py-2.5 pl-3 pr-2.5 text-left transition-colors hover:border-slate-300 hover:bg-slate-50"
      >
        <span className={`h-8 w-[3px] shrink-0 rounded-full ${accent}`} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[13px] font-semibold text-slate-900">{course.title}</span>
          <span className="block truncate text-[11px] tabular-nums text-slate-500">
            {hint ?? `${course.id} · ${course.credits} cr`}
          </span>
        </span>
        <StatusPill status={status} />
      </button>
    </li>
  )
}
