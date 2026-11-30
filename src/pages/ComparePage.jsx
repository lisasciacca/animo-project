import SquadTable from '../components/SquadTable'

// Pagina 3: due squadre a confronto
function ComparePage({ squadA, squadB, entries, onSlotChange }) {
  return (
    <div className="side-by-side">
      <div>
        <h2 className="section-title squad-label">Squad A</h2>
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
