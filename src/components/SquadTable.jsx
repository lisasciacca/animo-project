import SquadSlot from './SquadSlot'
import { getUniqueElements, getUniqueRoles } from '../utils/squad'

// =============================================================================
// SquadTable – tabella completa di una squadra (4 slot)
// -----------------------------------------------------------------------------
// Usata nelle pagine Squad, Compare e Raid.
// Props:
//   - squad: array dei 4 slot della squadra
//   - entries: tutti gli Aniimo del database
//   - onSlotChange: riceve la posizione dello slot e lo slot aggiornato
// =============================================================================
function SquadTable({ squad, entries, onSlotChange }) {
  // Valori per i menu dei filtri, calcolati una volta per tutta la tabella
  const elements = getUniqueElements(entries)
  const roles = getUniqueRoles(entries)

  return (
    // Il contenitore .table-scroll fa scorrere in orizzontale solo la tabella
    // quando lo schermo è troppo stretto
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
          {/* Database vuoto: un messaggio al posto degli slot.
              Altrimenti un SquadSlot per ogni slot della squadra. */}
          {entries.length === 0 ? (
            <tr>
              <td colSpan={7} className="empty-message">
                Add or import some Aniimo in the Database page first.
              </td>
            </tr>
          ) : (
            squad.map((slot, slotIndex) => (
              // Gli slot sono sempre 4 e non cambiano ordine, quindi la posizione può fare da key.
              // onChange aggiunge la posizione dello slot prima di passare la modifica al padre.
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
