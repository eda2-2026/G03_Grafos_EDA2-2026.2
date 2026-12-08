import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  COURSES,
  LANE_W,
  NODE_H,
  NODE_W,
  SEMESTERS,
  WORLD_H,
  WORLD_W,
  byId,
  laneX,
  nodeX,
  nodeY,
  type Status,
} from '../data'
import { CourseCard } from './CourseCard'
import { IconFit, IconHand, IconMinus, IconPlus } from './icons'
import { grafoDisciplinas } from '../grafo'
import { obterPrerequisitosDFS } from '../algoritmos/dfs'

interface T {
  x: number
  y: number
  k: number
}
const MIN_K = 0.45
const MAX_K = 1.8

const MINI_W = 236
const MINI_S = MINI_W / WORLD_W
const MINI_H = WORLD_H * MINI_S

const MINI_COLOR: Record<Status, string> = {
  done: '#34d399',
  planned: '#2563eb',
  available: '#0f172a',
  blocked: '#cbd5e1',
}

export function Graph({
  statuses,
  selectedId,
  dimmedIds,
  onSelect,
  semesterCredits,
}: {
  statuses: Record<string, Status>
  selectedId: string
  dimmedIds: Set<string>
  onSelect: (id: string) => void
  semesterCredits: number[]
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  const [t, setT] = useState<T>({ x: 0, y: 0, k: 0.9 })
  const [dragging, setDragging] = useState(false)
  const fitted = useRef(false)
  const selectedRef = useRef(selectedId)
  selectedRef.current = selectedId

  const focus = useCallback((id: string, w: number, h: number, k: number) => {
    const c = byId[id]
    setT({ k, x: w / 2 - (nodeX(c) + NODE_W / 2) * k, y: h / 2 - (nodeY(c) + NODE_H / 2) * k })
  }, [])

  const fit = useCallback((w: number, h: number) => {
    const k = Math.min(1, (w - 24) / WORLD_W, (h - 24) / WORLD_H)
    setT({ k, x: (w - WORLD_W * k) / 2, y: Math.max(8, (h - WORLD_H * k) / 2 - 24) })
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(() => {
      const w = el.clientWidth
      const h = el.clientHeight
      setSize({ w, h })
      if (!fitted.current && w > 0) {
        fitted.current = true
        focus(selectedRef.current, w, h, 0.8)
      }
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [focus])

  // Ao selecionar fora da tela (inspetor, barra lateral), centraliza a disciplina
  useEffect(() => {
    if (!fitted.current) return
    const c = byId[selectedId]
    const sx = t.x + nodeX(c) * t.k
    const sy = t.y + nodeY(c) * t.k
    const m = 24
    if (sx < m || sy < m || sx + NODE_W * t.k > size.w - m || sy + NODE_H * t.k > size.h - m) focus(selectedId, size.w, size.h, t.k)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId])

  const zoomAt = useCallback((factor: number, cx: number, cy: number) => {
    setT((p) => {
      const k = Math.min(MAX_K, Math.max(MIN_K, p.k * factor))
      const r = k / p.k
      return { k, x: cx - (cx - p.x) * r, y: cy - (cy - p.y) * r }
    })
  }, [])

  const drag = useRef<{ sx: number; sy: number; ox: number; oy: number } | null>(null)

  const edges = useMemo(() => {
    const list: { from: string; to: string }[] = []

    grafoDisciplinas.dependentes.forEach((destinos, origem) => {
      destinos.forEach((destino) => {
        list.push({ from: origem, to: destino })
      })
    })

  return list
}, [])

  const prerequisitos = useMemo(
  () => new Set(obterPrerequisitosDFS(grafoDisciplinas, selectedId)),
  [selectedId],
)

const kind = (e: { from: string; to: string }) => {
  const pertenceACadeia =
    prerequisitos.has(e.from) &&
    (e.to === selectedId || prerequisitos.has(e.to))

  if (pertenceACadeia) return 'in'
  if (e.from === selectedId) return 'out'

  return 'idle'
}

  const sorted = [...edges].sort((a, b) => (kind(a) === 'idle' ? 0 : 1) - (kind(b) === 'idle' ? 0 : 1))

  const COLORS = { in: '#10b981', out: '#2563eb', idle: '#cbd5e1' }

  // viewport do minimapa
  const vp = {
    x: (-t.x / t.k) * MINI_S,
    y: (-t.y / t.k) * MINI_S,
    w: (size.w / t.k) * MINI_S,
    h: (size.h / t.k) * MINI_S,
  }

  return (
    <div
      ref={ref}
      className={`relative h-full w-full overflow-hidden select-none ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
      style={{
        backgroundColor: '#f8fafc',
        backgroundImage: 'radial-gradient(circle, #cbd5e1 1.1px, transparent 1.3px)',
        backgroundSize: `${22 * t.k}px ${22 * t.k}px`,
        backgroundPosition: `${t.x}px ${t.y}px`,
      }}
      onPointerDown={(e) => {
        drag.current = { sx: e.clientX, sy: e.clientY, ox: t.x, oy: t.y }
        setDragging(true)
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={(e) => {
        const d = drag.current
        if (!d) return
        setT((p) => ({ ...p, x: d.ox + e.clientX - d.sx, y: d.oy + e.clientY - d.sy }))
      }}
      onPointerUp={() => {
        drag.current = null
        setDragging(false)
      }}
      onWheel={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        zoomAt(Math.exp(-e.deltaY * 0.0015), e.clientX - r.left, e.clientY - r.top)
      }}
    >
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: WORLD_W, height: WORLD_H, transform: `translate(${t.x}px, ${t.y}px) scale(${t.k})` }}
      >
        {/* Colunas por semestre */}
        {SEMESTERS.map((s, i) => (
          <div key={s}>
            <div
              className="absolute rounded-2xl border border-slate-200/70 bg-white/45"
              style={{ left: laneX(i), top: 0, width: LANE_W, height: WORLD_H - 8 }}
            />
            <div
              className="absolute flex items-center justify-between px-3.5"
              style={{ left: laneX(i), top: 14, width: LANE_W }}
            >
              <span className="text-[12px] font-semibold tracking-tight text-slate-700">{s}</span>
              <span className="text-[10.5px] font-medium tabular-nums text-slate-400">{semesterCredits[i]} cr</span>
            </div>
          </div>
        ))}

        {/* Arestas */}
        <svg className="absolute left-0 top-0 overflow-visible" width={WORLD_W} height={WORLD_H} style={{ pointerEvents: 'none' }}>
          <defs>
            {(Object.keys(COLORS) as (keyof typeof COLORS)[]).map((k) => (
              <marker key={k} id={`arrow-${k}`} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto">
                <path d="M1.5 1.5 8.5 5l-7 3.5" fill="none" stroke={COLORS[k]} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </marker>
            ))}
          </defs>
          {sorted.map((e) => {
            const a = byId[e.from]
            const b = byId[e.to]
            const x1 = nodeX(a) + NODE_W
            const y1 = nodeY(a) + NODE_H / 2
            const x2 = nodeX(b) - 2
            const y2 = nodeY(b) + NODE_H / 2
            const dx = (x2 - x1) * 0.5
            const k = kind(e)
            const faded = dimmedIds.has(e.from) || dimmedIds.has(e.to)
            return (
              <path
                key={e.from + e.to}
                d={`M${x1} ${y1} C${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`}
                fill="none"
                stroke={COLORS[k]}
                strokeWidth={k === 'idle' ? 1.5 : 2.25}
                strokeLinecap="round"
                opacity={faded ? 0.25 : k === 'idle' ? 0.9 : 1}
                markerEnd={`url(#arrow-${k})`}
              />
            )
          })}
        </svg>

        {/* Nós */}
        {COURSES.map((c) => (
          <CourseCard
            key={c.id}
            course={c}
            status={statuses[c.id]}
            selected={c.id === selectedId}
            relation={
              prerequisitos.has(c.id)
                ? 'incoming'
                : c.prereqs.includes(selectedId)
                  ? 'outgoing'
                  : null
            }
            dimmed={dimmedIds.has(c.id)}
            onSelect={() => onSelect(c.id)}
            className="absolute"
            style={{ left: nodeX(c), top: nodeY(c), width: NODE_W, height: NODE_H }}
          />
        ))}
      </div>

      {/* Legenda */}
      <div
        className="absolute left-4 top-4 flex items-center gap-3 rounded-lg border border-slate-200 bg-white/90 px-3 py-1.5 text-[11px] font-medium text-slate-600 shadow-sm backdrop-blur"
        onPointerDown={(e) => e.stopPropagation()}
      >
        <span className="flex items-center gap-1.5"><i className="h-0.5 w-4 rounded bg-emerald-500" />Pré-requisito</span>
        <span className="flex items-center gap-1.5"><i className="h-0.5 w-4 rounded bg-blue-600" />Desbloqueia</span>
      </div>

      {/* Mini-mapa */}
      <div
        className="absolute bottom-4 left-4 overflow-hidden rounded-xl border border-slate-200 bg-white/95 p-1.5 shadow-[0_4px_16px_-4px_rgba(15,23,42,0.12)]"
        onPointerDown={(e) => e.stopPropagation()}
      >
        <div
          className="relative cursor-pointer overflow-hidden rounded-md bg-slate-50"
          style={{ width: MINI_W, height: MINI_H }}
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            const wx = (e.clientX - r.left) / MINI_S
            const wy = (e.clientY - r.top) / MINI_S
            setT((p) => ({ ...p, x: size.w / 2 - wx * p.k, y: size.h / 2 - wy * p.k }))
          }}
        >
          {SEMESTERS.map((s, i) => (
            <div key={s} className="absolute rounded-sm bg-white" style={{ left: laneX(i) * MINI_S, top: 0, width: LANE_W * MINI_S, height: MINI_H }} />
          ))}
          {COURSES.map((c) => (
            <div
              key={c.id}
              className="absolute rounded-[2px]"
              style={{
                left: nodeX(c) * MINI_S,
                top: nodeY(c) * MINI_S,
                width: NODE_W * MINI_S,
                height: NODE_H * MINI_S * 0.8,
                background: MINI_COLOR[statuses[c.id]],
                outline: c.id === selectedId ? '1.5px solid #0f172a' : undefined,
                outlineOffset: 1,
              }}
            />
          ))}
          <div
            className="pointer-events-none absolute rounded-[3px] border-[1.5px] border-blue-600 bg-blue-600/10"
            style={{ left: vp.x, top: vp.y, width: vp.w, height: vp.h }}
          />
        </div>
      </div>

      {/* Controles de zoom e navegação */}
      <div
        className="absolute bottom-4 right-4 flex items-center gap-0.5 rounded-xl border border-slate-200 bg-white p-1 shadow-[0_4px_16px_-4px_rgba(15,23,42,0.12)]"
        onPointerDown={(e) => e.stopPropagation()}
      >
        <CtrlBtn label="Reduzir zoom" onClick={() => zoomAt(1 / 1.2, size.w / 2, size.h / 2)}><IconMinus size={15} /></CtrlBtn>
        <span className="w-11 text-center text-[12px] font-medium tabular-nums text-slate-700">{Math.round(t.k * 100)}%</span>
        <CtrlBtn label="Aumentar zoom" onClick={() => zoomAt(1.2, size.w / 2, size.h / 2)}><IconPlus size={15} /></CtrlBtn>
        <span className="mx-1 h-5 w-px bg-slate-200" />
        <CtrlBtn label="Ajustar à tela" onClick={() => fit(size.w, size.h)}><IconFit size={15} /></CtrlBtn>
        <CtrlBtn label="Arraste o fundo para mover" active><IconHand size={15} /></CtrlBtn>
      </div>
    </div>
  )
}

function CtrlBtn({ children, label, onClick, active }: { children: React.ReactNode; label: string; onClick?: () => void; active?: boolean }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      className={`grid size-8 place-items-center rounded-lg transition-colors ${active ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
    >
      {children}
    </button>
  )
}
