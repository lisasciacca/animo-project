import NavIcon from './NavIcon'
import { getElementClass, getRoleClass } from '../utils/squad'

// Scheda di un Aniimo nella griglia del Database
function EntryCard({ entry, onEdit, onDelete }) {
  const skillNames = entry.skills?.map((s) => s.name).join(' · ')

  return (
    <article className="card entry-card">
      <div className="entry-card-header">
        <h3 className="entry-card-name">{entry.name}</h3>
        <div className="entry-card-actions">
          <button
            className="btn btn-ghost btn-icon-only"
            aria-label={`Edit ${entry.name}`}
            title="Edit"
            onClick={() => onEdit(entry.id)}
          >
            <NavIcon name="edit" className="btn-icon" />
          </button>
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
