import SquadTable from '../components/SquadTable'
import SavedComp from '../components/SavedComp'
import NavIcon from '../components/NavIcon'

const MAX_TEAMS = 4

// Pagina Raid: costruttore di squadre e fino a 4 team salvati
function RaidPage({
  activeSquad,
  savedComps,
  editingIndex,
  entries,
  onSlotChange,
  onConfirm,
  onCancelEdit,
  onEdit,
  onReplace,
  onDelete,
}) {
  const isEditing = editingIndex !== null
  const isFull = savedComps.length >= MAX_TEAMS

  return (
    <div className="raid-layout">
      <div className="raid-left">
        <SquadTable
          squad={activeSquad}
          entries={entries}
          onSlotChange={(i, slot) => onSlotChange('page4Active', i, slot)}
        />
        <div className="raid-actions">
          {isEditing ? (
            <>
              <button className="btn btn-primary" onClick={onConfirm}>
                <NavIcon name="check" className="btn-icon" />
                Save team {editingIndex + 1}
              </button>
              <button className="btn btn-ghost" onClick={onCancelEdit}>
                Cancel
              </button>
            </>
          ) : isFull ? (
            <span className="muted">
              All {MAX_TEAMS} teams are saved. Use <b>Replace</b> on a team to swap it with this
              squad, or delete one to free a slot.
            </span>
          ) : (
            <>
              <button className="btn btn-primary" onClick={onConfirm}>
                <NavIcon name="check" className="btn-icon" />
                Confirm team
              </button>
              <span className="muted">
                {savedComps.length} of {MAX_TEAMS} teams saved
              </span>
            </>
          )}
        </div>
      </div>
      <div className="raid-right">
        <h2 className="section-title">Saved teams</h2>
        {Array.from({ length: MAX_TEAMS }, (_, i) => (
          <SavedComp
            key={i}
            comp={savedComps[i]}
            index={i}
            entries={entries}
            isEditing={editingIndex === i}
            canReplace={!isEditing}
            onEdit={onEdit}
            onReplace={onReplace}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  )
}

export default RaidPage
