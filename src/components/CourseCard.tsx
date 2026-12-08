import type { CSSProperties } from 'react'
import { type Course, type Status } from '../data'
import { IconCalendar, IconCheck, IconLock } from './icons'

export type Relation = 'incoming' | 'outgoing' | null

const SHELL: Record<Status, string> = {
  done: 'bg-white border-emerald-300/80',
  planned: 'bg-blue-50/60 border-blue-600 border-[1.5px] shadow-[0_2px_8px_-2px_rgba(37,99,235,0.25)]',
  available: 'bg-white border-slate-300 shadow-[0_1px_2px_rgba(15,23,42,0.06),0_2px_6px_-2px_rgba(15,23,42,0.08)] hover:border-slate-400',
  blocked: 'bg-slate-50 border-slate-200 opacity-60',
}

function StatusIcon({ status }: { status: Status }) {
  if (status === 'done')
    return (
      <span className="grid size-[18px] place-items-center rounded-full bg-emerald-500 text-white">
        <IconCheck size={11} strokeWidth={3} />
      </span>
    )
  if (status === 'planned')
    return (
      <span className="grid size-[18px] place-items-center rounded-full bg-blue-600 text-white">
        <IconCalendar size={10.5} strokeWidth={2.5} />
      </span>
    )
  if (status === 'blocked')
    return (
      <span className="grid size-[18px] place-items-center text-slate-400">
        <IconLock size={13} />
      </span>
    )
  return <span className="size-[9px] rounded-full border-2 border-slate-400 mr-[4px]" />
}

export function CourseCard({
  course,
  status,
  selected,
  relation,
  dimmed,
  style,
  onSelect,
  className = '',
}: {
  course: Course
  status: Status
  selected?: boolean
  relation?: Relation
  dimmed?: boolean
  style?: CSSProperties
  onSelect: () => void
  className?: string
}) {
  let ring = ''
  if (selected) ring = 'ring-[3px] ring-slate-900/10 !border-slate-900 !opacity-100 shadow-[0_8px_24px_-6px_rgba(15,23,42,0.25)]'
  else if (relation === 'incoming') ring = 'ring-[3px] ring-emerald-400/25 !border-emerald-500 !opacity-100'
  else if (relation === 'outgoing') ring = 'ring-[3px] ring-blue-500/20 !border-blue-500 !border-dashed !opacity-100 !bg-white'

  const accent =
    status === 'done' ? 'text-emerald-700 bg-emerald-50' : status === 'planned' ? 'text-blue-700 bg-blue-100/70' : 'text-slate-600 bg-slate-100'

  return (
    <button
      type="button"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={onSelect}
      style={style}
      aria-pressed={selected}
      className={`group flex flex-col justify-between rounded-xl border px-2.5 py-2 text-left transition-[box-shadow,border-color,opacity,background-color] duration-150 ${SHELL[status]} ${ring} ${dimmed ? '!opacity-[0.18]' : ''} ${className}`}
    >
      <div className="flex w-full items-center justify-between">
        <span className="text-[10.5px] font-medium tracking-wide text-slate-500 tabular-nums">{course.id}</span>
        <StatusIcon status={status} />
      </div>
      <div className="text-[12px] font-semibold leading-[1.2] tracking-[-0.005em] text-slate-900 line-clamp-3" title={course.title}>{course.title}</div>
      <div className="flex items-center gap-1.5">
        <span className={`rounded-md px-1.5 py-px text-[10.5px] font-semibold tabular-nums ${accent}`}>{course.credits} cr</span>
        {course.optional && !course.id.startsWith('OPT') && (
          <span className="rounded-md border border-violet-200 bg-violet-50 px-1.5 py-px text-[10px] font-medium text-violet-700">Optativa</span>
        )}
      </div>
    </button>
  )
}
