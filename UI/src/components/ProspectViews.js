import { Icon } from '../icons';

const statusLabels = [
  ['approached', 'Approached'],
  ['responded', 'Responded'],
  ['got_gig', 'Got a gig'],
];

function formatDate(value) {
  if (!value) {
    return 'Not set';
  }

  const raw = String(value).trim();
  const parsed = /^\d{4}-\d{2}-\d{2}$/.test(raw)
    ? new Date(`${raw}T00:00:00`)
    : new Date(raw);

  if (Number.isNaN(parsed.getTime())) {
    return raw;
  }

  return new Intl.DateTimeFormat(undefined, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(parsed);
}

function platformMonogram(platform) {
  return (platform || 'OT').slice(0, 2).toUpperCase();
}

function formatHandle(handle) {
  if (!handle) {
    return '—';
  }
  return `@${String(handle).replace(/^@+/, '')}`;
}

function formatNumber(value) {
  if (value === null || value === undefined) {
    return '—';
  }

  return new Intl.NumberFormat().format(value);
}

function StatusPill({ field, value, onChange, disabled }) {
  return (
    <button
      type="button"
      className={`status-pill ${value ? 'active' : ''}`}
      onClick={() => onChange(field, !value)}
      disabled={disabled}
      aria-pressed={Boolean(value)}
      title={`Mark ${statusLabels.find(([key]) => key === field)?.[1] || field}`}
    >
      <span className="status-dot" />
      {value ? 'Yes' : 'No'}
    </button>
  );
}

export function ProspectTable({
  prospects,
  onEdit,
  onDelete,
  onStatusChange,
  updatingId,
}) {
  return (
    <div className="table-shell">
      <table>
        <thead>
          <tr>
            <th>Prospect</th>
            <th>Platform</th>
            <th>Audience</th>
            <th>Occupation / niche</th>
            <th>Approached</th>
            <th>Responded</th>
            <th>Got a gig</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {prospects.map((prospect) => (
            <tr key={prospect.id}>
              <td>
                <div className="prospect-identity">
                  <span className="platform-monogram">
                    {platformMonogram(prospect.platform)}
                  </span>
                  <span>
                    <strong>{prospect.name || formatHandle(prospect.handle)}</strong>
                    <small>{formatHandle(prospect.handle)}</small>
                  </span>
                </div>
              </td>
              <td>
                <span className="platform-name">{prospect.platform || '—'}</span>
              </td>
              <td>{formatNumber(prospect.follower_count)}</td>
              <td>
                <span className="cell-primary">{prospect.occupation || '—'}</span>
                <small className="cell-secondary">{prospect.niche || 'No niche'}</small>
              </td>
              {statusLabels.map(([field]) => (
                <td key={field}>
                  <StatusPill
                    field={field}
                    value={prospect[field]}
                    onChange={(changedField, value) =>
                      onStatusChange(prospect.id, changedField, value)
                    }
                    disabled={updatingId === prospect.id}
                  />
                </td>
              ))}
              <td>
                <div className="row-actions">
                  <button
                    type="button"
                    className="icon-button"
                    aria-label={`Edit ${prospect.name || prospect.handle}`}
                    onClick={() => onEdit(prospect)}
                  >
                    <Icon name="edit" />
                  </button>
                  <button
                    type="button"
                    className="icon-button danger"
                    aria-label={`Delete ${prospect.name || prospect.handle}`}
                    onClick={() => onDelete(prospect)}
                  >
                    <Icon name="trash" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ProspectCards({
  prospects,
  groupBy,
  onEdit,
  onDelete,
  onStatusChange,
  updatingId,
}) {
  const groups = prospects.reduce((result, prospect) => {
    const raw =
      groupBy === 'occupation'
        ? prospect.occupation || 'Unspecified occupation'
        : prospect.platform || 'Other';
    const key = raw.trim().toLowerCase();

    if (!result[key]) {
      result[key] = { label: raw, items: [] };
    }

    result[key].items.push(prospect);
    return result;
  }, {});

  return (
    <div className="mobile-groups">
      {Object.entries(groups).map(([groupKey, group]) => (
        <section className="prospect-group" key={groupKey}>
          <div className="group-heading">
            <h2>{group.label}</h2>
            <span>{group.items.length}</span>
          </div>
          <div className="card-list">
            {group.items.map((prospect) => (
              <article className="prospect-card" key={prospect.id}>
                <div className="card-head">
                  <div className="prospect-identity">
                    <span className="platform-monogram">
                      {platformMonogram(prospect.platform)}
                    </span>
                    <span>
                      <strong>{prospect.name || formatHandle(prospect.handle)}</strong>
                      <small>{formatHandle(prospect.handle)}</small>
                    </span>
                  </div>
                  <div className="row-actions">
                    <button
                      type="button"
                      className="icon-button"
                      aria-label={`Edit ${prospect.name || prospect.handle}`}
                      onClick={() => onEdit(prospect)}
                    >
                      <Icon name="edit" />
                    </button>
                    <button
                      type="button"
                      className="icon-button danger"
                      aria-label={`Delete ${prospect.name || prospect.handle}`}
                      onClick={() => onDelete(prospect)}
                    >
                      <Icon name="trash" />
                    </button>
                  </div>
                </div>

                <dl className="card-facts">
                  <div>
                    <dt>Platform</dt>
                    <dd>{prospect.platform || '—'}</dd>
                  </div>
                  <div>
                    <dt>Followers</dt>
                    <dd>{formatNumber(prospect.follower_count)}</dd>
                  </div>
                  <div>
                    <dt>Niche</dt>
                    <dd>{prospect.niche || '—'}</dd>
                  </div>
                  <div>
                    <dt>Verified</dt>
                    <dd>{formatDate(prospect.verification_date)}</dd>
                  </div>
                </dl>

                <div className="card-statuses">
                  {statusLabels.map(([field, label]) => (
                    <label key={field}>
                      <span>{label}</span>
                      <StatusPill
                        field={field}
                        value={prospect[field]}
                        onChange={(changedField, value) =>
                          onStatusChange(prospect.id, changedField, value)
                        }
                        disabled={updatingId === prospect.id}
                      />
                    </label>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
