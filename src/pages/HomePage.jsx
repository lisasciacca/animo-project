import { useState } from 'react'
import EntryCard from '../components/EntryCard'
import EntryForm from '../components/EntryForm'
import Modal from '../components/Modal'
import NavIcon from '../components/NavIcon'
import { filterEntries, getUniqueElements, getUniqueRoles } from '../utils/squad'

// Pagina Database: griglia degli Aniimo con ricerca, filtri, import/export
// e un form in una finestra modale per crearli e modificarli
function HomePage({ entries, savedCompsCount, onLoad, onSaveEntry, onDeleteEntry, onClear }) {
  const [search, setSearch] = useState('')
  const [filterElement, setFilterElement] = useState('')
  const [filterRole, setFilterRole] = useState('')
  // null = finestra chiusa, 'new' = nuovo Aniimo, altrimenti l'id dell'Aniimo da modificare
  const [formTarget, setFormTarget] = useState(null)

  const elements = getUniqueElements(entries)
  const roles = getUniqueRoles(entries)
  const editingEntry =
    formTarget && formTarget !== 'new' ? entries.find((e) => e.id === formTarget) || null : null

  // Filtri per elemento e ruolo + ricerca per nome
  const visibleEntries = filterEntries(entries, filterElement, filterRole).filter((e) =>
    e.name?.toLowerCase().includes(search.trim().toLowerCase()),
  )
  const isFiltering = search || filterElement || filterRole

  async function handleFileChange(event) {
    const file = event.target.files[0]
    if (!file) return

    try {
      const text = await file.text()
      const data = JSON.parse(text)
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
    const blob = new Blob([JSON.stringify(entries, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'aniimo-database.json'
    link.click()
    URL.revokeObjectURL(url)
  }

  function handleSave(entry) {
    onSaveEntry(entry)
    setFormTarget(null)
  }

  function handleDelete(id) {
    const entry = entries.find((e) => e.id === id)
    if (!confirm(`Delete ${entry?.name ?? 'this Aniimo'}?`)) return
    onDeleteEntry(id)
  }

  function resetFilters() {
    setSearch('')
    setFilterElement('')
    setFilterRole('')
  }

  const hasData = entries.length > 0 || savedCompsCount > 0

  return (
    <>
      {/* Barra degli strumenti */}
      <div className="db-toolbar">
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

      {/* Riepilogo */}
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

      {/* Griglia */}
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
          {visibleEntries.map((entry) => (
            <EntryCard
              key={entry.id}
              entry={entry}
              onEdit={setFormTarget}
              onDelete={handleDelete}
            />
          ))}
          {!isFiltering && (
            <button className="entry-card-new" onClick={() => setFormTarget('new')}>
              <NavIcon name="plus" className="btn-icon" />
              New Aniimo
            </button>
          )}
        </div>
      )}

      {/* Finestra con il form */}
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
