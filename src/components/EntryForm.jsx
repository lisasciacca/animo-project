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

// Form per creare un nuovo Aniimo o modificarne uno esistente.
// Viene mostrato dentro una finestra modale: dopo il salvataggio la finestra si chiude.
function EntryForm({ editingEntry, elements, roles, onSave, onCancel }) {
  const [form, setForm] = useState(() =>
    editingEntry ? entryToForm(editingEntry) : emptyEntryForm(),
  )
  const [error, setError] = useState(null)

  // Suggerimenti: quelli standard + quelli già presenti nel database
  const elementOptions = [...new Set([...SUGGESTED_ELEMENTS, ...elements])]
  const roleOptions = [...new Set([...SUGGESTED_ROLES, ...roles])]

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function updateSkill(index, skill) {
    setForm((prev) => ({
      ...prev,
      skills: prev.skills.map((s, i) => (i === index ? skill : s)),
    }))
  }

  function addSkill() {
    setForm((prev) => ({ ...prev, skills: [...prev.skills, emptySkill()] }))
  }

  function removeSkill(index) {
    setForm((prev) => ({ ...prev, skills: prev.skills.filter((_, i) => i !== index) }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const validationError = validateEntryForm(form)
    if (validationError) {
      setError(validationError)
      return
    }
    onSave(formToEntry(form, editingEntry?.id))
  }

  return (
    <form className="entry-form" onSubmit={handleSubmit}>
      <label>
        Name *
        <input type="text" value={form.name} onChange={(e) => update('name', e.target.value)} />
      </label>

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

      {form.skills.map((skill, index) => (
        <AbilityFields
          key={skill.id}
          title={`Skill ${index + 1}${index === 0 ? ' *' : ''}`}
          value={skill}
          onChange={(v) => updateSkill(index, v)}
          onRemove={form.skills.length > 1 ? () => removeSkill(index) : null}
        />
      ))}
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
      {error && <p className="form-error">{error}</p>}

      <div className="form-actions">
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
