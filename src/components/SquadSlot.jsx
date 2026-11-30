import StatCells from './StatCells'
import {
  filterEntries,
  findEntry,
  getDefaultSkills,
  getElementClass,
  getRoleClass,
  sameId,
} from '../utils/squad'

// =============================================================================
// SquadSlot – le righe di uno slot della squadra
// -----------------------------------------------------------------------------
// Ogni slot occupa più righe della tabella:
//   1. selettore dell'Aniimo con i filtri per elemento e ruolo
//   2. trait
//   3. skill (2 nello slot 1, 1 negli altri)
//   4. ultimate (solo nello slot 1)
// Props:
//   - slot: dati dello slot (entryId, selectedSkills, filterElement, filterRole)
//   - slotIndex: posizione dello slot (0 = primo slot)
//   - entries: tutti gli Aniimo del database
//   - elements, roles: valori per i menu dei filtri
//   - onChange: riceve lo slot aggiornato
// =============================================================================
function SquadSlot({ slot, slotIndex, entries, elements, roles, onChange }) {
  // Aniimo che passano i filtri di questo slot
  const filteredEntries = filterEntries(entries, slot.filterElement, slot.filterRole)

  // Se l'entry scelta non passa i filtri, si mostra la prima disponibile.
  // È solo una sicurezza per la visualizzazione: lo stato viene già
  // corretto in App.jsx (syncSquadsWith) e in handleFilterChange.
  let entry = findEntry(entries, slot.entryId)
  if (!entry || !filteredEntries.some((e) => sameId(e.id, entry.id))) {
    entry = filteredEntries[0] || null
  }

  const isFirstSlot = slotIndex === 0
  // Numero di skill da mostrare: 2 nel primo slot, 1 negli altri
  const skillCount = isFirstSlot ? 2 : 1
  const skillsList = entry?.skills || []

  // Cambio di un filtro (elemento o ruolo)
  function handleFilterChange(type, value) {
    // Copia dello slot con il filtro cambiato (chiave calcolata in base al tipo di filtro)
    const nextSlot = {
      ...slot,
      [type === 'element' ? 'filterElement' : 'filterRole']: value,
    }
    // Se l'Aniimo scelto non passa più i filtri, si passa al primo disponibile
    const nextFiltered = filterEntries(entries, nextSlot.filterElement, nextSlot.filterRole)
    if (!nextFiltered.some((e) => sameId(e.id, nextSlot.entryId))) {
      const first = nextFiltered[0] || null
      nextSlot.entryId = first ? first.id : null
      nextSlot.selectedSkills = getDefaultSkills(first)
    }
    onChange(nextSlot)
  }

  // Cambio dell'Aniimo dal menu a tendina: le skill tornano a quelle di default
  function handleEntryChange(newEntryId) {
    const newEntry = findEntry(entries, newEntryId)
    onChange({
      ...slot,
      entryId: newEntry ? newEntry.id : null,
      selectedSkills: getDefaultSkills(newEntry),
    })
  }

  // Cambio di una skill: si copia l'array e si sostituisce solo la posizione scelta
  function handleSkillChange(skillIndex, newSkillId) {
    const selectedSkills = [...slot.selectedSkills]
    selectedSkills[skillIndex] = newSkillId
    onChange({ ...slot, entryId: entry ? entry.id : null, selectedSkills })
  }

  return (
    // Fragment: le righe finiscono direttamente nel <tbody> di SquadTable
    <>
      {/* 1. Selettore entry con filtri */}
      <tr className="entry-header">
        <td className="slot-label">Slot {slotIndex + 1}</td>
        <td>
          {/* Filtri per elemento e ruolo: il valore vuoto significa "tutti" */}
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
          {/* Scelta dell'Aniimo tra quelli filtrati. Il value è sempre una stringa
              (String(e.id)) perché il <select> lavora solo con stringhe */}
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
        {/* Badge di elemento e ruolo, su tutte e 5 le colonne delle statistiche.
            Se l'Aniimo non ha un ruolo si mostra "DPS", come nel file originale */}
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

      {/* 3. Skill: Array.from({ length: n }) crea un array di n posizioni,
          quindi questa parte crea 2 righe nel primo slot e 1 negli altri */}
      {Array.from({ length: skillCount }, (_, sIndex) => {
        // Skill scelta per questa posizione; se non esiste si usa la prima dell'Aniimo
        const skill =
          skillsList.find((s) => s && sameId(s.id, slot.selectedSkills[sIndex])) ||
          skillsList[0] ||
          null
        return (
          <tr key={`skill-${sIndex}`}>
            <td className="row-label">Skill {sIndex + 1}</td>
            <td>
              {/* Menu con tutte le skill dell'Aniimo */}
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
