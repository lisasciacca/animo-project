// =============================================================================
// entryForm.js – conversione e validazione dei dati del form
// -----------------------------------------------------------------------------
// Nel form tutto è testo, perché gli input restituiscono sempre stringhe.
// Nel database invece i numeri tornano numeri e i tag tornano un array.
// Queste funzioni convertono i dati da un formato all'altro.
// =============================================================================

// Suggerimenti per i campi Element e Role del form (vengono mostrati in una <datalist>)
export const SUGGESTED_ELEMENTS = ['Fire', 'Water', 'Grass', 'Lightning', 'Wind', 'Ice', 'Earth', 'Light', 'Dark']
export const SUGGESTED_ROLES = ['DPS', 'Breaker', 'Healer']

// Crea un id unico per un nuovo Aniimo o una nuova skill.
// Unisce l'ora attuale e un numero casuale, scritti in base 36 (cifre + lettere)
// per ottenere una stringa corta, per esempio "mx3rgencl103cc".
export function createId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

// Campi vuoti di un'abilità (trait, skill o ultimate) nel form
export function emptyAbility() {
  return { name: '', dmg: '', energy: '', cd: '', tags: '', descriptor: '' }
}

// Campi vuoti di una skill: come un'abilità, ma con un id
// (serve a React come "key" per distinguere le skill nell'elenco)
export function emptySkill() {
  return { ...emptyAbility(), id: createId() }
}

// Valori iniziali del form per un nuovo Aniimo: una sola skill vuota
export function emptyEntryForm() {
  return {
    name: '',
    element: '',
    role: '',
    trait: emptyAbility(),
    skills: [emptySkill()],
    ultimate: emptyAbility(),
  }
}

// Converte il testo di un campo nel valore da salvare:
// "" -> null, "12" -> 12, "120%" -> "120%"
// Se il testo è un numero diventa un numero, altrimenti resta testo.
function toValue(text) {
  const trimmed = String(text).trim()
  if (trimmed === '') return null
  const num = Number(trimmed)
  return Number.isNaN(num) ? trimmed : num
}

// Database -> form: trasforma un'abilità salvata nei valori di testo del form.
// I valori mancanti diventano stringhe vuote e i tag una stringa separata da virgole.
function abilityToForm(ability) {
  if (!ability) return emptyAbility()
  return {
    name: ability.name ?? '',
    dmg: ability.dmg ?? '',
    energy: ability.energy ?? '',
    cd: ability.cd ?? '',
    tags: ability.tags?.join(', ') ?? '',
    descriptor: ability.descriptor ?? '',
  }
}

// Form -> database: trasforma i campi di un'abilità nei dati da salvare.
// Un'abilità senza nome non viene salvata (restituisce null).
function formToAbility(form) {
  if (!form.name.trim()) return null
  return {
    name: form.name.trim(),
    dmg: toValue(form.dmg),
    energy: toValue(form.energy),
    cd: toValue(form.cd),
    // "burn, aoe" -> ["burn", "aoe"]: divide sulle virgole, toglie gli spazi
    // e scarta i tag vuoti (filter(Boolean) elimina le stringhe vuote)
    tags: form.tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean),
    descriptor: form.descriptor.trim(),
  }
}

// Database -> form: prepara i valori del form per modificare un Aniimo esistente.
// Se l'Aniimo non ha skill, il form ne mostra una vuota.
export function entryToForm(entry) {
  return {
    name: entry.name ?? '',
    element: entry.element ?? '',
    role: entry.role ?? '',
    trait: abilityToForm(entry.trait),
    skills: entry.skills?.length
      ? entry.skills.map((s) => ({ ...abilityToForm(s), id: s.id ?? createId() }))
      : [emptySkill()],
    ultimate: abilityToForm(entry.ultimate),
  }
}

// Form -> database: crea l'oggetto Aniimo da salvare.
// Se l'id non viene passato (nuovo Aniimo) ne crea uno nuovo.
// Le skill senza nome vengono scartate.
export function formToEntry(form, id) {
  return {
    id: id ?? createId(),
    name: form.name.trim(),
    element: form.element.trim(),
    role: form.role.trim(),
    trait: formToAbility(form.trait),
    skills: form.skills
      .map((s) => {
        const ability = formToAbility(s)
        return ability ? { id: s.id, ...ability } : null
      })
      .filter(Boolean),
    ultimate: formToAbility(form.ultimate),
  }
}

// Controlla i campi obbligatori del form.
// Restituisce un messaggio d'errore, oppure null se il form è valido.
export function validateEntryForm(form) {
  // Il nome non può essere vuoto (trim() toglie gli spazi, quindi "   " non vale)
  if (!form.name.trim()) return 'Please enter a name.'
  // Almeno una skill deve avere un nome
  if (!form.skills.some((s) => s.name.trim())) return 'Please add at least one skill with a name.'
  return null
}
