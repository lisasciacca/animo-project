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

function createAllSquads(entries) {
  return {
    page2: createDefaultSquad(entries),
    page3A: createDefaultSquad(entries),
    page3B: createDefaultSquad(entries),
    page4Active: createDefaultSquad(entries),
  }
}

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
  const [currentPage, setCurrentPage] = useState('page-1')
  // Questi stati vengono salvati nel browser e ritrovati al prossimo avvio
  const [entries, setEntries] = useLocalStorage(STORAGE_KEYS.entries, [])
  const [squads, setSquads] = useLocalStorage(STORAGE_KEYS.squads, createEmptySquads)
  const [savedComps, setSavedComps] = useLocalStorage(STORAGE_KEYS.savedComps, [])
  const [editingIndex, setEditingIndex] = useLocalStorage(STORAGE_KEYS.editingIndex, null)

  // Caricamento del JSON: imposta le squadre di default
  function handleLoad(data) {
    setEntries(data)
    setSquads(createAllSquads(data))
  }

  // Aggiunge un nuovo Aniimo o sostituisce quello con lo stesso id
  // Dopo una modifica al database, aggiorna squadre e team salvati che usavano
  // un Aniimo (o una skill) che non esiste più
  function syncSquadsWith(newEntries) {
    setSquads((prev) => {
      const updated = {}
      Object.keys(prev).forEach((key) => {
        updated[key] = resolveSquad(prev[key], newEntries)
      })
      return updated
    })
    setSavedComps((prev) => prev.map((comp) => resolveSquad(comp, newEntries)))
  }

  function handleSaveEntry(entry) {
    const exists = entries.some((e) => e.id === entry.id)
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

  // Sostituisce uno slot di una squadra senza modificare lo stato esistente
  function handleSlotChange(squadKey, slotIndex, newSlot) {
    setSquads((prev) => ({
      ...prev,
      [squadKey]: prev[squadKey].map((slot, i) => (i === slotIndex ? newSlot : slot)),
    }))
  }

  // Raid builder: salva (o aggiorna) la composizione attiva
  function handleConfirmRaid() {
    const savedCopy = squads.page4Active

    if (editingIndex !== null) {
      setSavedComps((prev) => prev.map((comp, i) => (i === editingIndex ? savedCopy : comp)))
      setEditingIndex(null)
    } else {
      if (savedComps.length >= 4) return
      setSavedComps((prev) => [...prev, savedCopy])
    }

    setSquads((prev) => ({ ...prev, page4Active: createDefaultSquad(entries) }))
  }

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

  return (
    <>
      <NavHeader currentPage={currentPage} onNavigate={setCurrentPage} />

      <main className="page-content">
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

        {currentPage === 'page-2' && (
          <SquadTable
            squad={squads.page2}
            entries={entries}
            onSlotChange={(i, slot) => handleSlotChange('page2', i, slot)}
          />
        )}

        {currentPage === 'page-3' && (
          <ComparePage
            squadA={squads.page3A}
            squadB={squads.page3B}
            entries={entries}
            onSlotChange={handleSlotChange}
          />
        )}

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
