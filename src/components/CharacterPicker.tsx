import { useEffect, useId, useMemo, useRef, useState } from 'react'
import type { Character } from '../data'
import { Portrait } from './Portrait'
import { cx } from '../lib/cx'

type Props = {
  characters: Character[]
  selectedId: string | null
  onSelect: (id: string | null) => void
}

export function CharacterPicker({ characters, selectedId, onSelect }: Props) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const listId = useId()
  const selected = characters.find((character) => character.id === selectedId) ?? null

  const matches = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return characters
    return characters.filter((character) => {
      const alias = character.alias?.toLowerCase() ?? ''
      return character.name.toLowerCase().includes(needle) || alias.includes(needle)
    })
  }, [characters, query])

  useEffect(() => {
    if (!open) return
    function onPointer(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onPointer)
    return () => document.removeEventListener('mousedown', onPointer)
  }, [open])

  return (
    <div className="picker" ref={rootRef}>
      <label className="picker-label" htmlFor="character-search">
        Character
      </label>
      <div className={cx('picker-box', open && 'is-open')}>
        {selected && <Portrait id={selected.id} className="picker-avatar" />}
        <input
          id="character-search"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          placeholder={selected ? `${selected.name}${selected.alias ? ` · ${selected.alias}` : ''}` : 'Search a hero or villain'}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.stopPropagation()
              setOpen(false)
            }
            if (event.key === 'Enter' && matches[0]) {
              event.preventDefault()
              onSelect(matches[0].id)
              setQuery('')
              setOpen(false)
            }
          }}
        />
        {selected && (
          <button
            type="button"
            className="text-button"
            onClick={() => {
              onSelect(null)
              setQuery('')
            }}
          >
            Clear
          </button>
        )}
        {open && (
          <ul id={listId} className="picker-list" role="listbox">
            {matches.length === 0 && <li className="picker-empty">No character matches that search.</li>}
            {matches.map((character) => (
              <li key={character.id} role="option" aria-selected={character.id === selectedId}>
                <button
                  type="button"
                  className={cx(character.id === selectedId && 'is-selected')}
                  onClick={() => {
                    onSelect(character.id)
                    setQuery('')
                    setOpen(false)
                  }}
                >
                  <Portrait id={character.id} />
                  <span className="picker-name">{character.name}</span>
                  {character.alias && <span className="alias">{character.alias}</span>}
                  <span className="alias">{character.appearances.length}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
