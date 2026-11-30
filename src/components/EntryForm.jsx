import { useState } from 'react'
import AbilityFields from './AbilityFields'
import NavIcon from './NavIcon'
import {
  emptyEntryForm,
  emptySkill,
  entryToForm,
  formToEntry,
  SUGGESTED_ELEMENTS,
  SUGGESTED_ROLES,
  validateEntryForm,
} from '../utils/entryForm'

// =============================================================================
// EntryForm – form per creare un nuovo Aniimo o modificarne uno esistente
// -----------------------------------------------------------------------------
// Viene mostrato dentro una finestra modale: dopo il salvataggio la finestra si chiude.
// Props:
//   - editingEntry: l'Aniimo da modificare, oppure null per crearne uno nuovo
//   - elements, roles: elementi e ruoli già presenti nel database (per i suggerimenti)
//   - onSave: riceve l'Aniimo pronto da salvare
//   - onCancel: chiude il form senza salvare
// =============================================================================
function EntryForm({ editingEntry, elements, roles, onSave, onCancel }) {
  // Valori dei campi: quelli dell'Aniimo da modificare oppure tutti vuoti.
  // La funzione passata a useState viene eseguita solo al primo render.
  const [form, setForm] = useState(() =>
    editingEntry ? entryToForm(editingEntry) : emptyEntryForm(),
  )
  // Messaggio d'errore della validazione (null = nessun errore)
  const [error, setError] = useState(null)

  // Suggerimenti: quelli standard + quelli già presenti nel database.
  // new Set elimina i doppioni, lo spread [...] lo ritrasforma in array.
  const elementOptions = [...new Set([...SUGGESTED_ELEMENTS, ...elements])]
  const roleOptions = [...new Set([...SUGGESTED_ROLES, ...roles])]

  // Aggiorna un campo del form (name, element, role, trait, ultimate).
  // Si usa la forma con "prev" per partire sempre dal valore più recente dello stato.
  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  // Sostituisce la skill in posizione "index" con quella aggiornata
  function updateSkill(index, skill) {
    setForm((prev) => ({
      ...prev,
      skills: prev.skills.map((s, i) => (i === index ? skill : s)),
    }))
  }

  // Aggiunge una skill vuota in fondo all'elenco
  function addSkill() {
    setForm((prev) => ({ ...prev, skills: [...prev.skills, emptySkill()] }))
  }

  // Toglie la skill in posizione "index" (filter tiene tutte le altre)
  function removeSkill(index) {
    setForm((prev) => ({ ...prev, skills: prev.skills.filter((_, i) => i !== index) }))
  }

  // Invio del form
  function handleSubmit(event) {
    // Blocca l'invio nativo del browser, che ricaricherebbe la pagina
    event.preventDefault()
    // Se un campo obbligatorio manca, mostra l'errore e si ferma
    const validationError = validateEntryForm(form)
    if (validationError) {
      setError(validationError)
      return
    }
    // Converte i valori del form nell'Aniimo da salvare.
    // Se si sta modificando un Aniimo, si mantiene il suo id.
    onSave(formToEntry(form, editingEntry?.id))
  }

  return (
    <form className="entry-form" onSubmit={handleSubmit}>
      {/* Mettere l'input dentro la <label> la collega al campo: cliccando il testo si attiva l'input */}
      <label>
        Name *
        <input type="text" value={form.name} onChange={(e) => update('name', e.target.value)} />
      </label>

      {/* Elemento e ruolo affiancati. L'attributo list collega l'input
          a una <datalist>, che mostra i suggerimenti mentre si scrive */}
      <div className="stats-row">
        <label>
          Element
          <input
            type="text"
            list="element-options"
            value={form.element}
            onChange={(e) => update('element', e.target.value)}
          />
        </label>
        <label>
          Role
          <input
            type="text"
            list="role-options"
            value={form.role}
            onChange={(e) => update('role', e.target.value)}
          />
        </label>
      </div>
      <datalist id="element-options">
        {elementOptions.map((el) => (
          <option key={el} value={el} />
        ))}
      </datalist>
      <datalist id="role-options">
        {roleOptions.map((r) => (
          <option key={r} value={r} />
        ))}
      </datalist>

      <AbilityFields title="Trait" value={form.trait} onChange={(v) => update('trait', v)} />

      {/* Un riquadro per ogni skill. La key è l'id della skill, così React non confonde
          i campi quando se ne toglie una. Il pulsante Remove compare solo se le skill sono più di una. */}
      {form.skills.map((skill, index) => (
        <AbilityFields
          key={skill.id}
          title={`Skill ${index + 1}${index === 0 ? ' *' : ''}`}
          value={skill}
          onChange={(v) => updateSkill(index, v)}
          onRemove={form.skills.length > 1 ? () => removeSkill(index) : null}
        />
      ))}
      {/* type="button": questo pulsante non invia il form */}
      <button type="button" className="btn btn-dashed" onClick={addSkill}>
        <NavIcon name="plus" className="btn-icon" />
        Add skill
      </button>

      <AbilityFields
        title="Ultimate"
        value={form.ultimate}
        onChange={(v) => update('ultimate', v)}
      />

      <p className="form-hint">
        * Required. Trait and ultimate are saved only if they have a name.
      </p>
      {/* Messaggio d'errore, mostrato solo se c'è */}
      {error && <p className="form-error">{error}</p>}

      <div className="form-actions">
        {/* type="submit": invia il form e quindi chiama handleSubmit */}
        <button type="submit" className="btn btn-primary">
          <NavIcon name="check" className="btn-icon" />
          {editingEntry ? 'Save changes' : 'Add Aniimo'}
        </button>
        <button type="button" className="btn btn-ghost" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  )
}

export default EntryForm
