// Conversione tra un'entry del database e i valori del form.
// Nel form tutto è testo (gli input restituiscono stringhe); nel database
// i numeri tornano numeri e i tag tornano un array.

export const SUGGESTED_ELEMENTS = ['Fire', 'Water', 'Grass', 'Lightning', 'Wind', 'Ice', 'Earth', 'Light', 'Dark']
export const SUGGESTED_ROLES = ['DPS', 'Breaker', 'Healer']

export function createId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

export function emptyAbility() {
  return { name: '', dmg: '', energy: '', cd: '', tags: '', descriptor: '' }
}

export function emptySkill() {
  return { ...emptyAbility(), id: createId() }
}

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

// "" -> null, "12" -> 12, "120%" -> "120%"
function toValue(text) {
  const trimmed = String(text).trim()
  if (trimmed === '') return null
  const num = Number(trimmed)
  return Number.isNaN(num) ? trimmed : num
}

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

function formToAbility(form) {
  if (!form.name.trim()) return null
  return {
    name: form.name.trim(),
    dmg: toValue(form.dmg),
    energy: toValue(form.energy),
    cd: toValue(form.cd),
    tags: form.tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean),
    descriptor: form.descriptor.trim(),
  }
}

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

// Restituisce un messaggio d'errore, oppure null se il form è valido
export function validateEntryForm(form) {
  if (!form.name.trim()) return 'Please enter a name.'
  if (!form.skills.some((s) => s.name.trim())) return 'Please add at least one skill with a name.'
  return null
}
