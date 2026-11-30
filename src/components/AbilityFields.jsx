// Campi di un'abilità (trait, skill o ultimate): nome e statistiche
function AbilityFields({ title, value, onChange, onRemove }) {
  function update(field, fieldValue) {
    onChange({ ...value, [field]: fieldValue })
  }

  return (
    <fieldset className="ability-fields">
      <legend>
        {title}
        {onRemove && (
          <button type="button" className="remove-btn" onClick={onRemove}>
            Remove
          </button>
        )}
      </legend>

      <input
        type="text"
        placeholder="Name"
        value={value.name}
        onChange={(e) => update('name', e.target.value)}
      />
      <div className="stats-row">
        <input
          type="text"
          placeholder="DMG"
          value={value.dmg}
          onChange={(e) => update('dmg', e.target.value)}
        />
        <input
          type="text"
          placeholder="Energy"
          value={value.energy}
          onChange={(e) => update('energy', e.target.value)}
        />
        <input
          type="text"
          placeholder="CD"
          value={value.cd}
          onChange={(e) => update('cd', e.target.value)}
        />
      </div>
      <input
        type="text"
        placeholder="Tags (separated by commas)"
        value={value.tags}
        onChange={(e) => update('tags', e.target.value)}
      />
      <textarea
        placeholder="Descriptor"
        rows={2}
        value={value.descriptor}
        onChange={(e) => update('descriptor', e.target.value)}
      />
    </fieldset>
  )
}

export default AbilityFields
