import NavIcon from './NavIcon'
import { getElementClass, getRoleClass } from '../utils/squad'

// =============================================================================
// EntryCard – scheda di un Aniimo nella griglia del Database
// -----------------------------------------------------------------------------
// Mostra nome, badge di elemento e ruolo, skill, trait e ultimate,
// con le icone per modificare ed eliminare l'Aniimo.
// Props:
//   - entry: l'Aniimo da mostrare
//   - onEdit: riceve l'id dell'Aniimo da modificare
//   - onDelete: riceve l'id dell'Aniimo da eliminare
// =============================================================================
function EntryCard({ entry, onEdit, onDelete }) {
  // Nomi delle skill uniti in un testo: "Ember · Flare"
  const skillNames = entry.skills?.map((s) => s.name).join(' · ')

  return (
    <article className="card entry-card">
      {/* Intestazione: nome e azioni */}
      <div className="entry-card-header">
        <h3 className="entry-card-name">{entry.name}</h3>
        <div className="entry-card-actions">
          {/* Pulsanti con solo icona: aria-label dà il nome agli screen reader,
              title mostra un suggerimento al passaggio del mouse */}
          <button
            className="btn btn-ghost btn-icon-only"
            aria-label={`Edit ${entry.name}`}
            title="Edit"
            onClick={() => onEdit(entry.id)}
          >
            <NavIcon name="edit" className="btn-icon" />
          </button>
          {/* btn-icon-danger fa diventare rosso il cestino al passaggio del mouse */}
          <button
            className="btn btn-ghost btn-icon-only btn-icon-danger"
            aria-label={`Delete ${entry.name}`}
            title="Delete"
            onClick={() => onDelete(entry.id)}
          >
            <NavIcon name="trash" className="btn-icon" />
          </button>
        </div>
      </div>

      {/* Badge: la riga compare solo se l'Aniimo ha un elemento o un ruolo */}
      {(entry.element || entry.role) && (
        <div className="entry-card-badges">
          {entry.element && (
            <span className={`element-badge ${getElementClass(entry.element)}`}>
              {entry.element}
            </span>
          )}
          {entry.role && (
            <span className={`role-badge ${getRoleClass(entry.role)}`}>{entry.role}</span>
          )}
        </div>
      )}

      {/* Lista di definizioni (<dl>): ogni <dt> è un'etichetta, il <dd> seguente il suo valore */}
      <dl className="entry-card-details">
        <dt>Skills</dt>
        <dd>{skillNames || '-'}</dd>
        <dt>Trait</dt>
        <dd>{entry.trait?.name ?? '-'}</dd>
        <dt>Ultimate</dt>
        <dd>{entry.ultimate?.name ?? '-'}</dd>
      </dl>
    </article>
  )
}

export default EntryCard
