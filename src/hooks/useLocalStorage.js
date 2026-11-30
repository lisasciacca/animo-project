import { useEffect, useState } from 'react'

// Come useState, ma il valore viene salvato nel localStorage del browser
// e ricaricato quando si riapre il sito.
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      if (saved !== null) return JSON.parse(saved)
    } catch (err) {
      console.error(`Impossibile leggere "${key}" dal localStorage`, err)
    }
    return typeof initialValue === 'function' ? initialValue() : initialValue
  })

  // Ogni volta che il valore cambia, lo salva
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (err) {
      // Succede per esempio se si supera il limite di spazio (~5 MB)
      console.error(`Impossibile salvare "${key}" nel localStorage`, err)
    }
  }, [key, value])

  return [value, setValue]
}

export default useLocalStorage
