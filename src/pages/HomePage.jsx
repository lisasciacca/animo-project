import { useState } from 'react'
import EntryCard from '../components/EntryCard'
import EntryForm from '../components/EntryForm'
import Modal from '../components/Modal'
import NavIcon from '../components/NavIcon'
import { filterEntries, getUniqueElements, getUniqueRoles } from '../utils/squad'

// =============================================================================
// HomePage – pagina Database
// -----------------------------------------------------------------------------
// Griglia degli Aniimo con ricerca, filtri, import/export del JSON
// e un form in una finestra modale per crearli e modificarli.
// Props (dati e funzioni da App.jsx):
//   - entries: tutti gli Aniimo del database
//   - savedCompsCount: numero di team salvati nel Raid
//   - onLoad: sostituisce il database con quello importato dal file JSON
//   - onSaveEntry: aggiunge o aggiorna un Aniimo
//   - onDeleteEntry: elimina un Aniimo dato il suo id
//   - onClear: cancella tutti i dati salvati
// =============================================================================
function HomePage({ entries, savedCompsCount, onLoad, onSaveEntry, onDeleteEntry, onClear }) {
  // Stato della barra degli strumenti: testo della ricerca e filtri.
  // È uno stato "locale": serve solo a questa pagina e non viene salvato.
  const [search, setSearch] = useState('')
  const [filterElement, setFilterElement] = useState('')
  const [filterRole, setFilterRole] = useState('')
  // null = finestra chiusa, 'new' = nuovo Aniimo, altrimenti l'id dell'Aniimo da modificare
  const [formTarget, setFormTarget] = useState(null)

  // Valori per i menu dei filtri e per i suggerimenti del form
  const elements = getUniqueElements(entries)
  const roles = getUniqueRoles(entries)
  // Aniimo da modificare: si cerca solo se formTarget è un id (non null e non 'new')
  const editingEntry =
    formTarget && formTarget !== 'new' ? entries.find((e) => e.id === formTarget) || null : null

  // Filtri per elemento e ruolo + ricerca per nome
  const visibleEntries = filterEntries(entries, filterElement, filterRole).filter((e) =>
    e.name?.toLowerCase().includes(search.trim().toLowerCase()),
  )
  // true se è attiva la ricerca o almeno un filtro
  const isFiltering = search || filterElement || filterRole

  // Import del file JSON scelto dall'utente.
  // È async perché file.text() legge il file in modo asincrono: await aspetta il risultato.
  async function handleFileChange(event) {
    const file = event.target.files[0]
    if (!file) return

    try {
      const text = await file.text()
      // Se il testo non è un JSON valido, JSON.parse lancia un errore che finisce nel catch
      const data = JSON.parse(text)
      // Il database deve essere un array di Aniimo
      if (!Array.isArray(data)) throw new Error('Il JSON deve essere un array di entry')
      onLoad(data)
    } catch (err) {
      alert('Invalid JSON file format!')
      console.error(err)
    }
    // Permette di ricaricare lo stesso file
    event.target.value = ''
  }

  // Scarica il database come file JSON
  function handleExport() {
    // JSON.stringify con 2 spazi di rientro rende il file leggibile.
    // Un Blob è un "file" creato in memoria dal browser.
    const blob = new Blob([JSON.stringify(entries, null, 2)], { type: 'application/json' })
    // Indirizzo temporaneo che punta al Blob
    const url = URL.createObjectURL(blob)
    // Link invisibile con l'attributo download: cliccandolo il browser salva il file
    const link = document.createElement('a')
    link.href = url
    link.download = 'aniimo-database.json'
    link.click()
    // Libera la memoria usata dall'indirizzo temporaneo
    URL.revokeObjectURL(url)
  }

  // Salva l'Aniimo dal form e chiude la finestra
  function handleSave(entry) {
    onSaveEntry(entry)
    setFormTarget(null)
  }

  // Elimina un Aniimo dopo la conferma dell'utente
  function handleDelete(id) {
    const entry = entries.find((e) => e.id === id)
    // confirm() mostra una finestra del browser con OK e Annulla: con Annulla ci si ferma
    if (!confirm(`Delete ${entry?.name ?? 'this Aniimo'}?`)) return
    onDeleteEntry(id)
  }

  // Azzera ricerca e filtri (link "Clear filters")
  function resetFilters() {
    setSearch('')
    setFilterElement('')
    setFilterRole('')
  }

  // C'è qualcosa da cancellare? Serve a disattivare il pulsante "Clear saved data"
  const hasData = entries.length > 0 || savedCompsCount > 0

  return (
    <>
      {/* Barra degli strumenti */}
      <div className="db-toolbar">
        {/* Campo di ricerca con l'icona della lente posizionata dentro (vedi .search-field in App.css) */}
        <div className="search-field">
          <NavIcon name="search" className="btn-icon" />
          <input
            type="search"
            placeholder="Search Aniimo"
            aria-label="Search Aniimo by name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {/* Filtri per elemento e ruolo: il valore vuoto significa "tutti" */}
        <select
          aria-label="Filter by element"
          value={filterElement}
          onChange={(e) => setFilterElement(e.target.value)}
        >
          <option value="">All elements</option>
          {elements.map((el) => (
            <option key={el} value={el}>
              {el}
            </option>
          ))}
        </select>
        <select
          aria-label="Filter by role"
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
        >
          <option value="">All roles</option>
          {roles.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>

        <div className="db-toolbar-actions">
          {/* Import: il pulsante è una <label> collegata (htmlFor) all'input file nascosto.
              Cliccando la label si apre la finestra per scegliere il file,
              così si evita l'aspetto poco elegante dell'input file del browser. */}
          <label
            htmlFor="json-input"
            className="btn btn-secondary btn-icon-only"
            title="Import JSON"
            aria-label="Import JSON"
          >
            <NavIcon name="upload" className="btn-icon" />
          </label>
          <input
            type="file"
            id="json-input"
            className="visually-hidden"
            accept=".json"
            onChange={handleFileChange}
          />
          {/* Download e cancellazione sono disattivati quando non ci sono dati */}
          <button
            className="btn btn-secondary btn-icon-only"
            title="Download JSON"
            aria-label="Download JSON"
            onClick={handleExport}
            disabled={entries.length === 0}
          >
            <NavIcon name="download" className="btn-icon" />
          </button>
          <button
            className="btn btn-secondary btn-icon-only btn-icon-danger"
            title="Clear saved data"
            aria-label="Clear saved data"
            onClick={onClear}
            disabled={!hasData}
          >
            <NavIcon name="trash" className="btn-icon" />
          </button>
          <button className="btn btn-primary" onClick={() => setFormTarget('new')}>
            <NavIcon name="plus" className="btn-icon" />
            New Aniimo
          </button>
        </div>
      </div>

      {/* Riepilogo: quanti Aniimo ci sono, oppure quanti ne mostra la ricerca */}
      {entries.length > 0 && (
        <p className="muted db-summary">
          {isFiltering
            ? `Showing ${visibleEntries.length} of ${entries.length} Aniimo`
            : `${entries.length} Aniimo saved in this browser`}
          {isFiltering && (
            <button className="link-btn" onClick={resetFilters}>
              Clear filters
            </button>
          )}
        </p>
      )}

      {/* Griglia. Tre casi:
          - database vuoto → riquadro per iniziare
          - nessun risultato per la ricerca → messaggio
          - altrimenti → una EntryCard per ogni Aniimo visibile */}
      {entries.length === 0 ? (
        <div className="empty-state">
          <h2 className="section-title">Start your Aniimo database</h2>
          <p className="muted">Create your first Aniimo or import a JSON file.</p>
          <div className="empty-state-actions">
            <button className="btn btn-primary" onClick={() => setFormTarget('new')}>
              <NavIcon name="plus" className="btn-icon" />
              New Aniimo
            </button>
            <label htmlFor="json-input" className="btn btn-secondary">
              <NavIcon name="upload" className="btn-icon" />
              Import JSON
            </label>
          </div>
        </div>
      ) : visibleEntries.length === 0 ? (
        <p className="empty-list">No Aniimo match your search.</p>
      ) : (
        <div className="entry-grid">
          {/* onEdit riceve l'id dell'Aniimo: setFormTarget(id) apre il form in modifica */}
          {visibleEntries.map((entry) => (
            <EntryCard
              key={entry.id}
              entry={entry}
              onEdit={setFormTarget}
              onDelete={handleDelete}
            />
          ))}
          {/* Scheda tratteggiata "New Aniimo" in fondo, nascosta durante la ricerca */}
          {!isFiltering && (
            <button className="entry-card-new" onClick={() => setFormTarget('new')}>
              <NavIcon name="plus" className="btn-icon" />
              New Aniimo
            </button>
          )}
        </div>
      )}

      {/* Finestra con il form: si apre quando formTarget non è null.
          La key fa ripartire il form da zero ogni volta che cambia l'Aniimo da modificare. */}
      {formTarget && (
        <Modal
          title={editingEntry ? `Edit ${editingEntry.name}` : 'New Aniimo'}
          onClose={() => setFormTarget(null)}
        >
          <EntryForm
            key={formTarget}
            editingEntry={editingEntry}
            elements={elements}
            roles={roles}
            onSave={handleSave}
            onCancel={() => setFormTarget(null)}
          />
        </Modal>
      )}
    </>
  )
}

export default HomePage
