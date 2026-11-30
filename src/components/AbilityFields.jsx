// =============================================================================
// AbilityFields – campi del form per un'abilità (trait, skill o ultimate)
// -----------------------------------------------------------------------------
// Mostra nome, DMG, Energy, CD, tag e descrizione di un'abilità.
// È un componente "controllato": non ha uno stato suo, riceve i valori da
// EntryForm e gli comunica ogni modifica.
// Props:
//   - title: titolo del riquadro (es. "Skill 1 *")
//   - value: oggetto con i valori di testo dei campi
//   - onChange: riceve l'oggetto aggiornato a ogni modifica
//   - onRemove: (facoltativa) se c'è, mostra il pulsante "Remove"
// =============================================================================
function AbilityFields({ title, value, onChange, onRemove }) {
  // Crea una copia dell'abilità con un solo campo cambiato.
  // [field] è una "chiave calcolata": usa il contenuto della variabile come nome del campo.
  function update(field, fieldValue) {
    onChange({ ...value, [field]: fieldValue })
  }

  return (
    // <fieldset> e <legend> raggruppano i campi sotto un titolo, anche per gli screen reader
    <fieldset className="ability-fields">
      <legend>
        {title}
        {/* Il pulsante Remove compare solo se il padre passa onRemove (cioè se ci sono più skill).
            type="button" evita che il click invii il form. */}
        {onRemove && (
          <button type="button" className="remove-btn" onClick={onRemove}>
            Remove
          </button>
        )}
      </legend>

      {/* Ogni input mostra il valore ricevuto (value) e a ogni tasto chiama update */}
      <input
        type="text"
        placeholder="Name"
        value={value.name}
        onChange={(e) => update('name', e.target.value)}
      />
      {/* DMG, Energy e CD sulla stessa riga. Sono input di testo e non numerici,
          così si possono scrivere anche valori come "120%" */}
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
