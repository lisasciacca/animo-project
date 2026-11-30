import SquadTable from '../components/SquadTable'

// =============================================================================
// ComparePage – pagina Compare: due squadre a confronto
// -----------------------------------------------------------------------------
// Props:
//   - squadA, squadB: le due squadre da mostrare
//   - entries: tutti gli Aniimo del database
//   - onSlotChange: funzione di App.jsx che aggiorna uno slot di una squadra
// =============================================================================
function ComparePage({ squadA, squadB, entries, onSlotChange }) {
  return (
    // .side-by-side affianca le due squadre su desktop e le mette in colonna sotto i 900px
    <div className="side-by-side">
      <div>
        <h2 className="section-title squad-label">Squad A</h2>
        {/* La chiave 'page3A' dice ad App.jsx quale squadra aggiornare */}
        <SquadTable
          squad={squadA}
          entries={entries}
          onSlotChange={(i, slot) => onSlotChange('page3A', i, slot)}
        />
      </div>
      <div>
        <h2 className="section-title squad-label">Squad B</h2>
        <SquadTable
          squad={squadB}
          entries={entries}
          onSlotChange={(i, slot) => onSlotChange('page3B', i, slot)}
        />
      </div>
    </div>
  )
}

export default ComparePage
