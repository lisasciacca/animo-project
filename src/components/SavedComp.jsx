import NavIcon from './NavIcon'
import { findEntry, getElementClass, sameId } from '../utils/squad'

// =============================================================================
// SavedComp – riepilogo di un team salvato nella pagina Raid
// -----------------------------------------------------------------------------
// Mostra in una tabella compatta gli Aniimo del team con trait, skill e ultimate,
// e le icone per modificare, sostituire ed eliminare il team.
// Props:
//   - comp: il team salvato (array di 4 slot), oppure undefined se lo spazio è vuoto
//   - index: posizione del team (0 = Team 1)
//   - entries: tutti gli Aniimo del database
//   - isEditing: true se questo team è aperto nel builder
//   - canReplace: true se si può mostrare l'icona di sostituzione
//   - onEdit, onReplace, onDelete: ricevono la posizione del team
// =============================================================================
function SavedComp({ comp, index, entries, isEditing, canReplace, onEdit, onReplace, onDelete }) {
  // Spazio vuoto: solo il titolo e la scritta "Empty" (bordo tratteggiato, vedi .saved-comp.empty)
  if (!comp) {
    return (
      <div className="card saved-comp empty">
        <div className="saved-comp-header">
          <span className="saved-comp-title">Team {index + 1}</span>
          <span className="muted">Empty</span>
        </div>
      </div>
    )
  }

  return (
    // La classe "editing" evidenzia con un bordo viola il team aperto nel builder
    <div className={`card saved-comp ${isEditing ? 'editing' : ''}`}>
      <div className="saved-comp-header">
        <span className="saved-comp-title">Team {index + 1}</span>
        <div className="saved-comp-actions">
          {/* Mentre il team è in modifica si mostra l'etichetta "Editing" al posto
              delle icone di modifica e sostituzione; il cestino resta sempre */}
          {isEditing ? (
            <span className="editing-badge">Editing</span>
          ) : (
            <>
              <button
                className="btn btn-ghost btn-icon-only"
                aria-label={`Edit team ${index + 1}`}
                title="Edit"
                onClick={() => onEdit(index)}
              >
                <NavIcon name="edit" className="btn-icon" />
              </button>
              {canReplace && (
                <button
                  className="btn btn-ghost btn-icon-only"
                  aria-label={`Replace team ${index + 1} with the builder squad`}
                  title="Replace with the builder squad"
                  onClick={() => onReplace(index)}
                >
                  <NavIcon name="replace" className="btn-icon" />
                </button>
              )}
            </>
          )}
          <button
            className="btn btn-ghost btn-icon-only btn-icon-danger"
            aria-label={`Delete team ${index + 1}`}
            title="Delete"
            onClick={() => onDelete(index)}
          >
            <NavIcon name="trash" className="btn-icon" />
          </button>
        </div>
      </div>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Slot</th>
              <th>Aniimo</th>
              <th>Trait</th>
              <th>Skills</th>
              <th>Ultimate</th>
            </tr>
          </thead>
          <tbody>
            {/* Una riga per ogni slot del team */}
            {comp.map((slot, sIdx) => {
              const entry = findEntry(entries, slot.entryId)
              const isFirst = sIdx === 0
              // Il primo slot ha 2 skill, gli altri 1 (come nella tabella della squadra)
              const skillCount = isFirst ? 2 : 1
              // Nomi delle skill scelte; se una skill non si trova si usa la prima dell'Aniimo
              const skillNames = []
              for (let k = 0; k < skillCount; k++) {
                const sk =
                  entry?.skills?.find((s) => s && sameId(s.id, slot.selectedSkills[k])) ||
                  entry?.skills?.[0]
                skillNames.push(sk ? sk.name : '-')
              }

              return (
                <tr key={sIdx}>
                  <td className="row-label">{sIdx + 1}</td>
                  <td>
                    {entry ? entry.name : '-'}
                    {entry && (
                      <>
                        <br />
                        <span className={`element-badge ${getElementClass(entry.element)}`}>
                          {entry.element}
                        </span>
                      </>
                    )}
                  </td>
                  <td>{entry?.trait?.name ?? '-'}</td>
                  <td>{skillNames.join(', ')}</td>
                  {/* L'ultimate si mostra solo per il primo slot */}
                  <td>{isFirst ? (entry?.ultimate?.name ?? '-') : '-'}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default SavedComp
