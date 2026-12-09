import { PHASE_COLOR, PHASES } from '../data'
import type { Phase } from '../data'
import type { KindFilter, MediumFilter, OrderMode } from '../lib/catalog'
import { cx, phaseVar } from '../lib/cx'

type Props = {
  order: OrderMode
  kind: KindFilter
  medium: MediumFilter
  phases: Phase[]
  filtersDirty: boolean
  shown: number
  total: number
  onOrder: (order: OrderMode) => void
  onKind: (kind: KindFilter) => void
  onMedium: (medium: MediumFilter) => void
  onTogglePhase: (phase: Phase) => void
  onAllPhases: () => void
  onResetFilters: () => void
}

export function Controls({
  order,
  kind,
  medium,
  phases,
  filtersDirty,
  shown,
  total,
  onOrder,
  onKind,
  onMedium,
  onTogglePhase,
  onAllPhases,
  onResetFilters,
}: Props) {
  return (
    <div className="toolbar panel">
      <div className="toolbar-head">
        <span className="deck-label">Catalog</span>
        <p className="match-count">
          <strong>{shown}</strong> of {total}
        </p>
      </div>
      <div className="toolbar-row">
        <div className="segment" role="group" aria-label="Order">
          <button
            type="button"
            className={cx(order === 'release' && 'is-on')}
            aria-pressed={order === 'release'}
            onClick={() => onOrder('release')}
          >
            Release order
          </button>
          <button
            type="button"
            className={cx(order === 'story' && 'is-on')}
            aria-pressed={order === 'story'}
            onClick={() => onOrder('story')}
          >
            Story order
          </button>
        </div>
        <div className="segment" role="group" aria-label="Kind">
          <button type="button" className={cx(kind === 'all' && 'is-on')} aria-pressed={kind === 'all'} onClick={() => onKind('all')}>
            All
          </button>
          <button
            type="button"
            className={cx(kind === 'movie' && 'is-on')}
            aria-pressed={kind === 'movie'}
            onClick={() => onKind('movie')}
          >
            Movies
          </button>
          <button
            type="button"
            className={cx(kind === 'series' && 'is-on')}
            aria-pressed={kind === 'series'}
            onClick={() => onKind('series')}
          >
            Series
          </button>
        </div>
        <div className="segment" role="group" aria-label="Medium">
          {(
            [
              ['all', 'All media'],
              ['live-action', 'Live-action'],
              ['animated', 'Animated'],
              ['shorts', 'Shorts'],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={cx(medium === value && 'is-on')}
              aria-pressed={medium === value}
              onClick={() => onMedium(value)}
            >
              {label}
            </button>
          ))}
        </div>
        {filtersDirty && (
          <button type="button" className="text-button" onClick={onResetFilters}>
            Reset filters
          </button>
        )}
      </div>
      <div className="toolbar-row phases-row">
        <span className="row-label">Phases</span>
        <button type="button" className={cx('phase-chip all', phases.length === PHASES.length && 'is-on')} onClick={onAllPhases}>
          All
        </button>
        {PHASES.map((phase) => {
          const on = phases.includes(phase)
          return (
            <button
              key={phase}
              type="button"
              className={cx('phase-chip', on && 'is-on')}
              aria-pressed={on}
              style={phaseVar(PHASE_COLOR[phase])}
              onClick={() => onTogglePhase(phase)}
            >
              {phase}
            </button>
          )
        })}
        <p className="order-hint">
          {order === 'release'
            ? 'The order audiences first met them.'
            : 'A curated main-timeline watch order. Other universes stay in their own band.'}
        </p>
      </div>
    </div>
  )
}
