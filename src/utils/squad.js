// Funzioni di supporto per squadre, filtri e badge.
// Sono funzioni "pure": non modificano lo stato, restituiscono sempre valori nuovi.

// Confronta gli id come stringhe: il valore di un <select> è sempre una stringa,
// mentre nel JSON l'id potrebbe essere un numero.
export function sameId(a, b) {
  return a != null && b != null && String(a) === String(b)
}

// Prime due skill di un'entry (se ne ha una sola, la usa due volte)
export function getDefaultSkills(entry) {
  return [entry?.skills?.[0]?.id ?? null, entry?.skills?.[1]?.id ?? entry?.skills?.[0]?.id ?? null]
}

// Squadra vuota: lo slot 1 ha 2 skill, gli altri 1
export function createEmptySquad() {
  return [
    { entryId: null, selectedSkills: [null, null], filterElement: '', filterRole: '' },
    { entryId: null, selectedSkills: [null], filterElement: '', filterRole: '' },
    { entryId: null, selectedSkills: [null], filterElement: '', filterRole: '' },
    { entryId: null, selectedSkills: [null], filterElement: '', filterRole: '' },
  ]
}

// Squadra con le prime 4 entry del database già selezionate
export function createDefaultSquad(entries) {
  if (!entries || entries.length === 0) return createEmptySquad()
  return createEmptySquad().map((slot, index) => {
    const entry = entries[index] || entries[0] || null
    return {
      ...slot,
      entryId: entry ? entry.id : null,
      selectedSkills: getDefaultSkills(entry),
    }
  })
}

export function filterEntries(entries, filterElement, filterRole) {
  return entries.filter((e) => {
    if (!e) return false
    const matchElement = !filterElement || e.element?.toLowerCase() === filterElement.toLowerCase()
    const matchRole = !filterRole || e.role?.toLowerCase() === filterRole.toLowerCase()
    return matchElement && matchRole
  })
}

export function findEntry(entries, id) {
  return entries.find((e) => e && sameId(e.id, id)) || null
}

export function getUniqueElements(entries) {
  const elements = new Set()
  entries.forEach((e) => {
    if (e && e.element) elements.add(e.element)
  })
  return Array.from(elements).sort()
}

export function getUniqueRoles(entries) {
  const roles = new Set()
  entries.forEach((e) => {
    if (e && e.role) roles.add(e.role)
  })
  return Array.from(roles).sort()
}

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

const ROLE_CLASSES = {
  dps: 'role-dps',
  breaker: 'role-breaker',
  healer: 'role-healer',
}

export function getElementClass(element) {
  return ELEMENT_CLASSES[element?.toLowerCase()] || 'elem-dark'
}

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

  if (!entry || !filtered.some((e) => sameId(e.id, entry.id))) {
    const first = filtered[0] || null
    return { ...slot, entryId: first ? first.id : null, selectedSkills: getDefaultSkills(first) }
  }

  const skills = entry.skills || []
  const defaults = getDefaultSkills(entry)
  const selectedSkills = slot.selectedSkills.map((id, i) =>
    skills.some((s) => s && sameId(s.id, id)) ? id : (defaults[i] ?? null),
  )
  const changed = selectedSkills.some((id, i) => id !== slot.selectedSkills[i])
  return changed ? { ...slot, selectedSkills } : slot
}

export function resolveSquad(squad, entries) {
  return squad.map((slot) => resolveSlot(slot, entries))
}
