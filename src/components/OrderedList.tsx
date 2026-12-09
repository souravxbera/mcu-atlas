import { useMemo, useRef } from 'react'
import { formatRelease, kindLabel, mediumLabel, PHASE_COLOR } from '../data'
import type { Title } from '../data'
import { cx, phaseVar } from '../lib/cx'
import { useCascadeReveal } from '../lib/useCascadeReveal'
import { Poster } from './Poster'

type Props = {
  titles: Title[]
  selectedTitleId: string | null
  characterName: string | null
  onSelectTitle: (id: string) => void
}

export function OrderedList({ titles, selectedTitleId, characterName, onSelectTitle }: Props) {
  const listRef = useRef<HTMLOListElement>(null)
  const revealKey = useMemo(() => titles.map((title) => title.id).join('|'), [titles])
  useCascadeReveal(listRef, '.title-card', revealKey, {
    staggerMs: 80,
    maxStagger: 6,
    threshold: 0.22,
    rootMargin: '0px 0px -32px 0px',
  })

  return (
    <section className="panel list-panel" aria-label="Ordered list">
      <header className="panel-head">
        <div>
          <h2>{characterName ? `${characterName}'s titles` : 'In this order'}</h2>
          <p>
            {titles.length} {titles.length === 1 ? 'title' : 'titles'}
            {characterName ? ` featuring ${characterName}` : ''}.
          </p>
        </div>
      </header>
      {titles.length === 0 ? (
        <div className="empty-block">
          <p>The current filters leave this list empty.</p>
        </div>
      ) : (
        <ol className="title-list" ref={listRef}>
          {titles.map((title, index) => (
            <li key={title.id}>
              <button
                type="button"
                className={cx('title-card', title.id === selectedTitleId && 'is-selected')}
                style={phaseVar(PHASE_COLOR[title.phase])}
                aria-pressed={title.id === selectedTitleId}
                onClick={() => onSelectTitle(title.id)}
              >
                <Poster title={title} className="list-poster" />
                <span className="list-copy">
                  <span className="list-kicker">
                    <span className="list-index">{String(index + 1).padStart(2, '0')}</span>
                    <span>{kindLabel(title)}</span>
                    <span>Phase {title.phase}</span>
                  </span>
                  <span className="list-name">{title.name}</span>
                  <span className="list-meta">
                    {formatRelease(title.releaseDate)} · {mediumLabel(title)}
                    {title.storyOrder == null ? ' · Off timeline' : ''}
                    {title.status === 'upcoming' ? ' · Upcoming' : ''}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
