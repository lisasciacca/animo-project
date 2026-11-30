import SquadSlot from './SquadSlot'
import { getUniqueElements, getUniqueRoles } from '../utils/squad'

// Tabella completa di una squadra (4 slot)
function SquadTable({ squad, entries, onSlotChange }) {
  const elements = getUniqueElements(entries)
  const roles = getUniqueRoles(entries)

  return (
    <div className="table-scroll">
      <table className="squad-table">
        <thead>
          <tr>
            <th>Slot</th>
            <th>Entry / Skill</th>
            <th>DMG</th>
            <th>Energy</th>
            <th>CD</th>
            <th>Tags</th>
            <th>Descriptor</th>
          </tr>
        </thead>
        <tbody>
          {entries.length === 0 ? (
            <tr>
              <td colSpan={7} className="empty-message">
                Add or import some Aniimo in the Database page first.
              </td>
            </tr>
          ) : (
            squad.map((slot, slotIndex) => (
              <SquadSlot
                key={slotIndex}
                slot={slot}
                slotIndex={slotIndex}
                entries={entries}
                elements={elements}
                roles={roles}
                onChange={(newSlot) => onSlotChange(slotIndex, newSlot)}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default SquadTable
