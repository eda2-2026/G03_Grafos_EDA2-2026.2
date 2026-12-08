import { Sidebar, type StatusFilter } from './Sidebar'

export type { StatusFilter } from './Sidebar'

export function PlanningPanel(props: Parameters<typeof Sidebar>[0]) {
  return <Sidebar {...props} />
}
