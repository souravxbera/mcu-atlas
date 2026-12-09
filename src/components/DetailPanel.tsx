import { useEffect, useRef } from 'react'
import {
  charactersForTitle,
  formatRelease,
  kindLabel,
  mediumLabel,
  PHASE_COLOR,
  releaseRank,
  releaseYear,
  titles,
} from '../data'
import type { Title } from '../data'
import { Poster } from './Poster'
import { Portrait } from './Portrait'

type Props = {
  title: Title
  onClose: () => void
  onSelectCharacter: (id: string) => void
}

export function DetailPanel({ title, onClose, onSelectCharacter }: Props) {
  const people = charactersForTitle(title.id)
  const rank = releaseRank.get(title.id)
  const dialogRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()
    return () => {
      document.body.style.overflow = previous
    }
  }, [])

  return (
    <div className="detail-backdrop" onClick={onClose}>
    <aside
      className="panel detail-panel"
      id="detail-panel"
      role="dialog"
      aria-modal="true"
      aria-label={`${title.name} details`}
      tabIndex={-1}
      ref={dialogRef}
      onClick={(event) => event.stopPropagation()}
    >
      <header className="detail-top">
        <p className="detail-kicker" style={{ color: PHASE_COLOR[title.phase] }}>
          Phase {title.phase} · {kindLabel(title)} · {mediumLabel(title)}
        </p>
        <button type="button" className="text-button" onClick={onClose}>
          Close
        </button>
      </header>
      <div className="detail-hero">
        <Poster title={title} className="detail-poster" />
        <div className="detail-heading">
          <h2>{title.name}</h2>
          <p className="detail-date">
            {releaseYear(title.releaseDate)} · {formatRelease(title.releaseDate)}
            {title.status === 'upcoming' ? ' · Upcoming' : ''}
          </p>
        </div>
      </div>
      <div className="detail-body">
        <p className="detail-summary">{title.summary}</p>
        <dl className="detail-facts">
          <div>
            <dt>Release order</dt>
            <dd>
              {rank} of {titles.length}
            </dd>
          </div>
          <div>
            <dt>Story order</dt>
            <dd>{title.storyOrder == null ? 'Off the main timeline' : `${title.storyOrder} on the main timeline`}</dd>
          </div>
        </dl>
        {title.status === 'upcoming' && (
          <p className="detail-note">This film is still ahead of release, so the character chart leaves it unlinked.</p>
        )}
        {title.storyOrder == null && (
          <p className="detail-note">Story order keeps this title in the off-timeline band instead of assigning it a year on the main path.</p>
        )}
        <h3>Tracked characters</h3>
        {people.length === 0 ? (
          <p className="detail-note">None of the tracked characters have a logged appearance here.</p>
        ) : (
          <ul className="people-list">
            {people.map(({ character, kind }) => (
              <li key={character.id}>
                <button type="button" onClick={() => onSelectCharacter(character.id)}>
                  <Portrait id={character.id} />
                  <span className="person-copy">
                    <span className="person-name">{character.name}</span>
                    {character.alias && <span className="alias">{character.alias}</span>}
                    {kind === 'variant' && <em>Variant</em>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
    </div>
  )
}
