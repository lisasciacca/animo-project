import NavIcon from './NavIcon'
import { findEntry, getElementClass, sameId } from '../utils/squad'

// Riepilogo di una composizione salvata nel Raid Builder
function SavedComp({ comp, index, entries, isEditing, canReplace, onEdit, onReplace, onDelete }) {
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
    <div className={`card saved-comp ${isEditing ? 'editing' : ''}`}>
      <div className="saved-comp-header">
        <span className="saved-comp-title">Team {index + 1}</span>
        <div className="saved-comp-actions">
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
            {comp.map((slot, sIdx) => {
              const entry = findEntry(entries, slot.entryId)
              const isFirst = sIdx === 0
              const skillCount = isFirst ? 2 : 1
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
