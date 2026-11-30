import StatCells from './StatCells'
import {
  filterEntries,
  findEntry,
  getDefaultSkills,
  getElementClass,
  getRoleClass,
  sameId,
} from '../utils/squad'

// Le righe di uno slot: selettore con filtri, trait, skill e (solo slot 1) ultimate
function SquadSlot({ slot, slotIndex, entries, elements, roles, onChange }) {
  const filteredEntries = filterEntries(entries, slot.filterElement, slot.filterRole)

  // Se l'entry scelta non passa i filtri, si mostra la prima disponibile
  let entry = findEntry(entries, slot.entryId)
  if (!entry || !filteredEntries.some((e) => sameId(e.id, entry.id))) {
    entry = filteredEntries[0] || null
  }

  const isFirstSlot = slotIndex === 0
  const skillCount = isFirstSlot ? 2 : 1
  const skillsList = entry?.skills || []

  function handleFilterChange(type, value) {
    const nextSlot = {
      ...slot,
      [type === 'element' ? 'filterElement' : 'filterRole']: value,
    }
    const nextFiltered = filterEntries(entries, nextSlot.filterElement, nextSlot.filterRole)
    if (!nextFiltered.some((e) => sameId(e.id, nextSlot.entryId))) {
      const first = nextFiltered[0] || null
      nextSlot.entryId = first ? first.id : null
      nextSlot.selectedSkills = getDefaultSkills(first)
    }
    onChange(nextSlot)
  }

  function handleEntryChange(newEntryId) {
    const newEntry = findEntry(entries, newEntryId)
    onChange({
      ...slot,
      entryId: newEntry ? newEntry.id : null,
      selectedSkills: getDefaultSkills(newEntry),
    })
  }

  function handleSkillChange(skillIndex, newSkillId) {
    const selectedSkills = [...slot.selectedSkills]
    selectedSkills[skillIndex] = newSkillId
    onChange({ ...slot, entryId: entry ? entry.id : null, selectedSkills })
  }

  return (
    <>
      {/* 1. Selettore entry con filtri */}
      <tr className="entry-header">
        <td className="slot-label">Slot {slotIndex + 1}</td>
        <td>
          <div className="filter-group">
            <select
              value={slot.filterElement}
              onChange={(e) => handleFilterChange('element', e.target.value)}
            >
              <option value="">-- All Elements --</option>
              {elements.map((el) => (
                <option key={el} value={el}>
                  {el}
                </option>
              ))}
            </select>
            <select
              value={slot.filterRole}
              onChange={(e) => handleFilterChange('role', e.target.value)}
            >
              <option value="">-- All Roles --</option>
              {roles.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
          <select
            value={entry ? String(entry.id) : ''}
            onChange={(e) => handleEntryChange(e.target.value)}
          >
            {filteredEntries.length === 0 ? (
              <option value="">-- No matches found --</option>
            ) : (
              filteredEntries.map((e) => (
                <option key={e.id} value={String(e.id)}>
                  {e.name} ({e.element || 'Unknown'}, {e.role || 'Unknown'})
                </option>
              ))
            )}
          </select>
        </td>
        <td colSpan={5}>
          {entry && (
            <>
              <span className={`element-badge ${getElementClass(entry.element)}`}>
                {entry.element}
              </span>
              <span className={`role-badge ${getRoleClass(entry.role)}`}>
                {entry.role || 'DPS'}
              </span>
            </>
          )}
        </td>
      </tr>

      {/* 2. Trait */}
      <tr>
        <td className="row-label">Trait</td>
        <td>
          <b>{entry?.trait?.name ?? '-'}</b>
        </td>
        <StatCells item={entry?.trait} />
      </tr>

      {/* 3. Skill */}
      {Array.from({ length: skillCount }, (_, sIndex) => {
        const skill =
          skillsList.find((s) => s && sameId(s.id, slot.selectedSkills[sIndex])) ||
          skillsList[0] ||
          null
        return (
          <tr key={`skill-${sIndex}`}>
            <td className="row-label">Skill {sIndex + 1}</td>
            <td>
              <select
                value={skill ? String(skill.id) : ''}
                onChange={(e) => handleSkillChange(sIndex, e.target.value)}
              >
                {skillsList.length === 0 ? (
                  <option value="">-</option>
                ) : (
                  skillsList.map((s) => (
                    <option key={s.id} value={String(s.id)}>
                      {s.name}
                    </option>
                  ))
                )}
              </select>
            </td>
            <StatCells item={skill} />
          </tr>
        )
      })}

      {/* 4. Ultimate (solo slot 1) */}
      {isFirstSlot && (
        <tr>
          <td className="row-label">Ultimate</td>
          <td>
            <b>{entry?.ultimate?.name ?? '-'}</b>
          </td>
          <StatCells item={entry?.ultimate} />
        </tr>
      )}
    </>
  )
}

export default SquadSlot
