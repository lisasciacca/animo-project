// =============================================================================
// squad.js – funzioni di supporto per squadre, filtri e badge
// -----------------------------------------------------------------------------
// Sono funzioni "pure": non modificano mai i dati che ricevono, ma restituiscono
// sempre valori nuovi. Così possono essere usate con lo stato di React senza
// rischiare di modificarlo per sbaglio.
// =============================================================================

// Confronta due id come stringhe.
// Serve perché il valore di un <select> è sempre una stringa ("1"), mentre
// nel JSON l'id potrebbe essere un numero (1): con === non sarebbero uguali.
// Se uno dei due id manca (null o undefined) il risultato è false.
export function sameId(a, b) {
  return a != null && b != null && String(a) === String(b)
}

// Restituisce gli id delle prime due skill di un Aniimo.
// Se l'Aniimo ha una sola skill, la usa per entrambe le posizioni;
// se non ne ha (o l'Aniimo non c'è) restituisce null.
// L'operatore ?. evita errori quando un valore è undefined,
// l'operatore ?? sceglie il valore di riserva quando il primo è null o undefined.
export function getDefaultSkills(entry) {
  return [entry?.skills?.[0]?.id ?? null, entry?.skills?.[1]?.id ?? entry?.skills?.[0]?.id ?? null]
}

// Crea una squadra vuota con 4 slot.
// Ogni slot ricorda: l'Aniimo scelto (entryId), le skill scelte (selectedSkills)
// e i filtri per elemento e ruolo. Lo slot 1 ha 2 skill, gli altri 1.
export function createEmptySquad() {
  return [
    { entryId: null, selectedSkills: [null, null], filterElement: '', filterRole: '' },
    { entryId: null, selectedSkills: [null], filterElement: '', filterRole: '' },
    { entryId: null, selectedSkills: [null], filterElement: '', filterRole: '' },
    { entryId: null, selectedSkills: [null], filterElement: '', filterRole: '' },
  ]
}

// Crea una squadra con i primi 4 Aniimo del database già selezionati.
// Se il database ha meno di 4 Aniimo, gli slot in più usano il primo.
// Con il database vuoto restituisce una squadra vuota.
export function createDefaultSquad(entries) {
  if (!entries || entries.length === 0) return createEmptySquad()
  return createEmptySquad().map((slot, index) => {
    const entry = entries[index] || entries[0] || null
    // Lo spread (...slot) copia lo slot vuoto e poi sovrascrive solo i campi indicati
    return {
      ...slot,
      entryId: entry ? entry.id : null,
      selectedSkills: getDefaultSkills(entry),
    }
  })
}

// Filtra gli Aniimo per elemento e ruolo.
// Un filtro vuoto ('') significa "tutti". Il confronto ignora maiuscole e minuscole.
export function filterEntries(entries, filterElement, filterRole) {
  return entries.filter((e) => {
    if (!e) return false
    const matchElement = !filterElement || e.element?.toLowerCase() === filterElement.toLowerCase()
    const matchRole = !filterRole || e.role?.toLowerCase() === filterRole.toLowerCase()
    return matchElement && matchRole
  })
}

// Cerca un Aniimo tramite il suo id. Restituisce null se non lo trova.
export function findEntry(entries, id) {
  return entries.find((e) => e && sameId(e.id, id)) || null
}

// Elenco degli elementi presenti nel database, senza doppioni e in ordine alfabetico.
// Il Set tiene un solo esemplare di ogni valore; Array.from lo trasforma in array.
// Serve per riempire i menu a tendina dei filtri.
export function getUniqueElements(entries) {
  const elements = new Set()
  entries.forEach((e) => {
    if (e && e.element) elements.add(e.element)
  })
  return Array.from(elements).sort()
}

// Elenco dei ruoli presenti nel database, senza doppioni e in ordine alfabetico.
export function getUniqueRoles(entries) {
  const roles = new Set()
  entries.forEach((e) => {
    if (e && e.role) roles.add(e.role)
  })
  return Array.from(roles).sort()
}

// Collega ogni elemento (in minuscolo) alla classe CSS del suo badge colorato.
// Le classi sono definite in App.css, nella sezione "Badge".
const ELEMENT_CLASSES = {
  fire: 'elem-fire',
  water: 'elem-water',
  grass: 'elem-grass',
  lightning: 'elem-lightning',
  wind: 'elem-wind',
  ice: 'elem-ice',
  earth: 'elem-earth',
  light: 'elem-light',
  dark: 'elem-dark',
}

// Collega ogni ruolo (in minuscolo) alla classe CSS della sua etichetta.
const ROLE_CLASSES = {
  dps: 'role-dps',
  breaker: 'role-breaker',
  healer: 'role-healer',
}

// Classe CSS del badge di un elemento. Gli elementi sconosciuti usano lo stile "dark".
export function getElementClass(element) {
  return ELEMENT_CLASSES[element?.toLowerCase()] || 'elem-dark'
}

// Classe CSS dell'etichetta di un ruolo. I ruoli sconosciuti usano lo stile viola di default.
export function getRoleClass(role) {
  return ROLE_CLASSES[role?.toLowerCase()] || 'role-default'
}

// Controlla che uno slot punti ancora a un Aniimo valido.
// Stessa regola del file originale: se l'Aniimo non esiste più o non passa i filtri
// dello slot, si usa il primo Aniimo disponibile. Se una skill selezionata non esiste
// più, si usa quella di default per quella posizione.
export function resolveSlot(slot, entries) {
  const filtered = filterEntries(entries, slot.filterElement, slot.filterRole)
  const entry = findEntry(entries, slot.entryId)

  // Caso 1: l'Aniimo non c'è più o non passa i filtri → si passa al primo disponibile
  if (!entry || !filtered.some((e) => sameId(e.id, entry.id))) {
    const first = filtered[0] || null
    return { ...slot, entryId: first ? first.id : null, selectedSkills: getDefaultSkills(first) }
  }

  // Caso 2: l'Aniimo è valido → si controllano una per una le skill scelte
  const skills = entry.skills || []
  const defaults = getDefaultSkills(entry)
  const selectedSkills = slot.selectedSkills.map((id, i) =>
    skills.some((s) => s && sameId(s.id, id)) ? id : (defaults[i] ?? null),
  )

  // Se nessuna skill è cambiata si restituisce lo stesso slot:
  // così React capisce che non c'è niente da aggiornare
  const changed = selectedSkills.some((id, i) => id !== slot.selectedSkills[i])
  return changed ? { ...slot, selectedSkills } : slot
}

// Applica resolveSlot a tutti gli slot di una squadra
export function resolveSquad(squad, entries) {
  return squad.map((slot) => resolveSlot(slot, entries))
}
