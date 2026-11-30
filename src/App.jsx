import { useState } from 'react'
import useLocalStorage from './hooks/useLocalStorage'
import NavHeader from './components/NavHeader'
import Footer from './components/Footer'
import SquadTable from './components/SquadTable'
import HomePage from './pages/HomePage'
import ComparePage from './pages/ComparePage'
import RaidPage from './pages/RaidPage'
import { createDefaultSquad, createEmptySquad, resolveSquad } from './utils/squad'
import './App.css'

// =============================================================================
// App.jsx – componente principale
// -----------------------------------------------------------------------------
// Contiene lo stato principale del sito (database, squadre, team del Raid),
// le funzioni che lo modificano e la scelta della pagina da mostrare.
// I componenti figli ricevono i dati e le funzioni tramite props.
// =============================================================================

// Crea le 4 squadre del sito con i primi Aniimo del database:
// page2 = pagina Squad, page3A e page3B = pagina Compare, page4Active = builder del Raid
function createAllSquads(entries) {
  return {
    page2: createDefaultSquad(entries),
    page3A: createDefaultSquad(entries),
    page3B: createDefaultSquad(entries),
    page4Active: createDefaultSquad(entries),
  }
}

// Le stesse 4 squadre, ma vuote (database ancora vuoto)
function createEmptySquads() {
  return {
    page2: createEmptySquad(),
    page3A: createEmptySquad(),
    page3B: createEmptySquad(),
    page4Active: createEmptySquad(),
  }
}

// Chiavi usate nel localStorage
const STORAGE_KEYS = {
  entries: 'aniimo-entries',
  squads: 'aniimo-squads',
  savedComps: 'aniimo-saved-comps',
  editingIndex: 'aniimo-editing-index',
}

function App() {
  // Pagina aperta (gli id sono in pagesConfig.js). Non viene salvata:
  // il sito riparte sempre dalla pagina Database.
  const [currentPage, setCurrentPage] = useState('page-1')
  // Questi stati vengono salvati nel browser e ritrovati al prossimo avvio
  const [entries, setEntries] = useLocalStorage(STORAGE_KEYS.entries, [])
  const [squads, setSquads] = useLocalStorage(STORAGE_KEYS.squads, createEmptySquads)
  const [savedComps, setSavedComps] = useLocalStorage(STORAGE_KEYS.savedComps, [])
  // Posizione del team del Raid in modifica, oppure null
  const [editingIndex, setEditingIndex] = useLocalStorage(STORAGE_KEYS.editingIndex, null)

  // ---------------------------------------------------------------------------
  // Database
  // ---------------------------------------------------------------------------

  // Caricamento del JSON: imposta le squadre di default
  function handleLoad(data) {
    setEntries(data)
    setSquads(createAllSquads(data))
  }

  // Dopo una modifica al database, aggiorna squadre e team salvati che usavano
  // un Aniimo (o una skill) che non esiste più
  function syncSquadsWith(newEntries) {
    // squads è un oggetto con 4 squadre: Object.keys le scorre una per una
    setSquads((prev) => {
      const updated = {}
      Object.keys(prev).forEach((key) => {
        updated[key] = resolveSquad(prev[key], newEntries)
      })
      return updated
    })
    setSavedComps((prev) => prev.map((comp) => resolveSquad(comp, newEntries)))
  }

  // Aggiunge un nuovo Aniimo o sostituisce quello con lo stesso id
  function handleSaveEntry(entry) {
    const exists = entries.some((e) => e.id === entry.id)
    // map sostituisce l'Aniimo modificato; lo spread [...entries, entry] lo aggiunge in fondo
    const newEntries = exists
      ? entries.map((e) => (e.id === entry.id ? entry : e))
      : [...entries, entry]
    setEntries(newEntries)
    if (entries.length === 0) {
      // Primo Aniimo creato: riempie le squadre vuote
      setSquads(createAllSquads(newEntries))
    } else {
      syncSquadsWith(newEntries)
    }
  }

  // Elimina un Aniimo (filter tiene tutti gli altri) e aggiorna le squadre che lo usavano
  function handleDeleteEntry(id) {
    const newEntries = entries.filter((e) => e.id !== id)
    setEntries(newEntries)
    syncSquadsWith(newEntries)
  }

  // Cancella tutto: dati salvati nel browser e stato del sito
  function handleClearData() {
    if (!confirm('Delete the saved database and all saved teams?')) return
    Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key))
    setEntries([])
    setSquads(createEmptySquads())
    setSavedComps([])
    setEditingIndex(null)
  }

  // ---------------------------------------------------------------------------
  // Squadre
  // ---------------------------------------------------------------------------

  // Sostituisce uno slot di una squadra senza modificare lo stato esistente.
  // squadKey indica la squadra ('page2', 'page3A', 'page3B' o 'page4Active'),
  // slotIndex la posizione dello slot, newSlot il nuovo contenuto.
  function handleSlotChange(squadKey, slotIndex, newSlot) {
    setSquads((prev) => ({
      ...prev,
      [squadKey]: prev[squadKey].map((slot, i) => (i === slotIndex ? newSlot : slot)),
    }))
  }

  // ---------------------------------------------------------------------------
  // Raid
  // ---------------------------------------------------------------------------

  // Raid builder: salva (o aggiorna) la composizione attiva
  function handleConfirmRaid() {
    const savedCopy = squads.page4Active

    if (editingIndex !== null) {
      // Si stava modificando un team: lo si sostituisce con il builder
      setSavedComps((prev) => prev.map((comp, i) => (i === editingIndex ? savedCopy : comp)))
      setEditingIndex(null)
    } else {
      // Nuovo team: si aggiunge in fondo, al massimo 4
      if (savedComps.length >= 4) return
      setSavedComps((prev) => [...prev, savedCopy])
    }

    // Il builder torna alla squadra di default
    setSquads((prev) => ({ ...prev, page4Active: createDefaultSquad(entries) }))
  }

  // Apre un team salvato nel builder per modificarlo
  function handleEditRaid(index) {
    if (!savedComps[index]) return
    setEditingIndex(index)
    setSquads((prev) => ({ ...prev, page4Active: savedComps[index] }))
  }

  // Esce dalla modifica senza salvare e riporta il builder alla squadra di default
  function resetRaidBuilder() {
    setEditingIndex(null)
    setSquads((prev) => ({ ...prev, page4Active: createDefaultSquad(entries) }))
  }

  // Sostituisce un team salvato con la squadra presente nel builder
  function handleReplaceRaid(index) {
    // Non si può sostituire uno spazio vuoto né farlo durante una modifica
    if (!savedComps[index] || editingIndex !== null) return
    if (!confirm(`Replace team ${index + 1} with the squad in the builder?`)) return
    setSavedComps((prev) => prev.map((comp, i) => (i === index ? squads.page4Active : comp)))
    resetRaidBuilder()
  }

  // Elimina un team salvato: i team successivi salgono di una posizione
  function handleDeleteRaid(index) {
    if (!savedComps[index]) return
    if (!confirm(`Delete team ${index + 1}?`)) return
    setSavedComps((prev) => prev.filter((_, i) => i !== index))

    if (editingIndex === index) {
      // Era il team in modifica: il builder torna vuoto
      resetRaidBuilder()
    } else if (editingIndex !== null && editingIndex > index) {
      // Il team in modifica è salito di una posizione
      setEditingIndex(editingIndex - 1)
    }
  }

  // ---------------------------------------------------------------------------
  // Interfaccia: header, pagina aperta e footer.
  // Con "condizione && <Componente />" React mostra solo la pagina scelta.
  // ---------------------------------------------------------------------------
  return (
    <>
      <NavHeader currentPage={currentPage} onNavigate={setCurrentPage} />

      <main className="page-content">
        {/* Pagina Database */}
        {currentPage === 'page-1' && (
          <HomePage
            entries={entries}
            savedCompsCount={savedComps.length}
            onLoad={handleLoad}
            onSaveEntry={handleSaveEntry}
            onDeleteEntry={handleDeleteEntry}
            onClear={handleClearData}
          />
        )}

        {/* Pagina Squad: una sola tabella, non serve un componente pagina */}
        {currentPage === 'page-2' && (
          <SquadTable
            squad={squads.page2}
            entries={entries}
            onSlotChange={(i, slot) => handleSlotChange('page2', i, slot)}
          />
        )}

        {/* Pagina Compare */}
        {currentPage === 'page-3' && (
          <ComparePage
            squadA={squads.page3A}
            squadB={squads.page3B}
            entries={entries}
            onSlotChange={handleSlotChange}
          />
        )}

        {/* Pagina Raid */}
        {currentPage === 'page-4' && (
          <RaidPage
            activeSquad={squads.page4Active}
            savedComps={savedComps}
            editingIndex={editingIndex}
            entries={entries}
            onSlotChange={handleSlotChange}
            onConfirm={handleConfirmRaid}
            onCancelEdit={resetRaidBuilder}
            onEdit={handleEditRaid}
            onReplace={handleReplaceRaid}
            onDelete={handleDeleteRaid}
          />
        )}
      </main>

      <Footer />
    </>
  )
}

export default App
