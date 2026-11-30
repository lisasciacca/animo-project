import SquadTable from '../components/SquadTable'
import SavedComp from '../components/SavedComp'
import NavIcon from '../components/NavIcon'

// Numero massimo di team del raid (lo stesso limite del gioco: 4 giocatori in co-op)
const MAX_TEAMS = 4

// =============================================================================
// RaidPage – pagina Raid: builder di squadre e fino a 4 team salvati
// -----------------------------------------------------------------------------
// A sinistra il builder (una squadra da comporre), a destra i team salvati.
// Tutti i dati e le funzioni arrivano da App.jsx tramite props:
//   - activeSquad: la squadra nel builder
//   - savedComps: array dei team salvati
//   - editingIndex: posizione del team in modifica, oppure null
//   - entries: tutti gli Aniimo del database
//   - onSlotChange: aggiorna uno slot del builder
//   - onConfirm: salva il builder come nuovo team o nel team in modifica
//   - onCancelEdit: esce dalla modifica senza salvare
//   - onEdit, onReplace, onDelete: azioni sui singoli team salvati
// =============================================================================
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
  // true se si sta modificando un team salvato
  const isEditing = editingIndex !== null
  // true se tutti gli spazi per i team sono occupati
  const isFull = savedComps.length >= MAX_TEAMS

  return (
    <div className="raid-layout">
      {/* Colonna sinistra: il builder */}
      <div className="raid-left">
        <SquadTable
          squad={activeSquad}
          entries={entries}
          onSlotChange={(i, slot) => onSlotChange('page4Active', i, slot)}
        />
        {/* Sotto la tabella cambiano i pulsanti a seconda della situazione:
            - si sta modificando un team → "Save team N" e "Cancel"
            - 4 team già salvati → un messaggio che spiega cosa fare
            - altrimenti → "Confirm team" e il conteggio dei team salvati */}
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

      {/* Colonna destra: i 4 spazi per i team. Array.from crea sempre 4 riquadri:
          quelli senza team (savedComps[i] è undefined) vengono mostrati come vuoti */}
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
