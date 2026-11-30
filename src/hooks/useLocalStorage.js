import { useEffect, useState } from 'react'

// =============================================================================
// useLocalStorage – hook personalizzato
// -----------------------------------------------------------------------------
// Funziona come useState, ma il valore viene salvato nel localStorage del browser
// e ricaricato quando si riapre il sito.
// Uso: const [entries, setEntries] = useLocalStorage('aniimo-entries', [])
//   - key: nome con cui il valore viene salvato nel localStorage
//   - initialValue: valore di partenza se non c'è niente di salvato
//     (può essere anche una funzione, chiamata solo quando serve)
// =============================================================================
function useLocalStorage(key, initialValue) {
  // Valore iniziale "pigro": la funzione passata a useState viene eseguita
  // solo al primo render, così il localStorage non viene riletto a ogni aggiornamento
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      // Il localStorage salva solo testo: JSON.parse lo ritrasforma in array/oggetto
      if (saved !== null) return JSON.parse(saved)
    } catch (err) {
      // Per esempio se il testo salvato non è un JSON valido
      console.error(`Impossibile leggere "${key}" dal localStorage`, err)
    }
    // Niente di salvato: si usa il valore iniziale
    return typeof initialValue === 'function' ? initialValue() : initialValue
  })

  // Ogni volta che il valore cambia, lo salva.
  // L'array [key, value] dice a React di rieseguire l'effetto solo quando uno dei due cambia.
  useEffect(() => {
    try {
      // JSON.stringify trasforma array e oggetti in testo
      localStorage.setItem(key, JSON.stringify(value))
    } catch (err) {
      // Succede per esempio se si supera il limite di spazio (~5 MB)
      console.error(`Impossibile salvare "${key}" nel localStorage`, err)
    }
  }, [key, value])

  // Restituisce la stessa coppia di useState: [valore, funzione per cambiarlo]
  return [value, setValue]
}

export default useLocalStorage
