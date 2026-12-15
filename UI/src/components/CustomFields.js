import { useEffect, useState } from 'react';
import { Icon } from '../icons';

const fieldTypes = ['text', 'number', 'boolean', 'date', 'select'];

const emptyField = {
  key: '',
  label: '',
  field_type: 'text',
  options: [],
  is_required: false,
  position: 0,
};

export default function CustomFields({
  fields,
  onCreate,
  onUpdate,
  onDeactivate,
  busy,
}) {
  const [form, setForm] = useState(emptyField);
  const [editingId, setEditingId] = useState(null);
  const [optionsText, setOptionsText] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!editingId) {
      setForm(emptyField);
      setOptionsText('');
    }
  }, [editingId]);

  function beginEdit(field) {
    setError('');
    setEditingId(field.id);
    setForm({
      key: field.key || '',
      label: field.label || '',
      field_type: field.field_type || 'text',
      options: field.options || [],
      is_required: Boolean(field.is_required),
      position: field.position ?? 0,
    });
    setOptionsText((field.options || []).join(', '));
  }

  function updateField(event) {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    const label = form.label.trim();
    if (!label) {
      setError('Add a field label.');
      return;
    }

    const options = optionsText
      .split(',')
      .map((option) => option.trim())
      .filter(Boolean);

    if (form.field_type === 'select' && options.length === 0) {
      setError('Add at least one option for a select field.');
      return;
    }

    const payload = {
      label,
      field_type: form.field_type,
      is_required: Boolean(form.is_required),
      position: Number(form.position) || 0,
      options: form.field_type === 'select' ? options : [],
    };

    try {
      if (editingId) {
        await onUpdate(editingId, payload);
      } else {
        const key = (form.key || '')
          .trim()
          .toLowerCase()
          .replace(/\s+/g, '_')
          .replace(/[^a-z0-9_]/g, '');

        if (!/^[a-z][a-z0-9_]{0,49}$/.test(key)) {
          setError(
            'Field key must start with a letter and use only lowercase letters, numbers, and underscores.',
          );
          return;
        }

        await onCreate({
          ...payload,
          key,
        });
      }
      setEditingId(null);
      setForm(emptyField);
      setOptionsText('');
    } catch (submitError) {
      setError(submitError.message);
    }
  }

  return (
    <div className="custom-fields-layout">
      <section className="content-panel field-form-panel">
        <div className="panel-heading">
          <span>{editingId ? 'Edit field' : 'New field'}</span>
          <h2>{editingId ? 'Refine a custom detail' : 'Extend your ledger'}</h2>
          <p>
            Custom fields appear in the prospect form and remain stored with each
            prospect.
          </p>
        </div>

        <form className="compact-form" onSubmit={handleSubmit}>
          {!editingId && (
            <label>
              <span>Field key</span>
              <input
                name="key"
                value={form.key}
                onChange={updateField}
                placeholder="contact_email"
                required
              />
              <small>Lowercase letters, numbers, and underscores.</small>
            </label>
          )}

          <label>
            <span>Label</span>
            <input
              name="label"
              value={form.label}
              onChange={updateField}
              placeholder="Contact email"
              required
            />
          </label>

          <div className="two-column-fields">
            <label>
              <span>Type</span>
              <select
                name="field_type"
                value={form.field_type}
                onChange={updateField}
              >
                {fieldTypes.map((type) => (
                  <option key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span>Position</span>
              <input
                type="number"
                min="0"
                name="position"
                value={form.position}
                onChange={updateField}
              />
            </label>
          </div>

          {form.field_type === 'select' && (
            <label>
              <span>Options</span>
              <input
                value={optionsText}
                onChange={(event) => setOptionsText(event.target.value)}
                placeholder="Option one, Option two"
                required
              />
              <small>Separate choices with commas.</small>
            </label>
          )}

          <label className="checkbox-row">
            <input
              type="checkbox"
              name="is_required"
              checked={form.is_required}
              onChange={updateField}
            />
            <span>Require this field for every prospect</span>
          </label>

          {error && <div className="inline-alert error">{error}</div>}

          <div className="form-actions">
            {editingId && (
              <button
                type="button"
                className="button secondary"
                onClick={() => {
                  setEditingId(null);
                  setError('');
                }}
              >
                Cancel
              </button>
            )}
            <button type="submit" className="button primary" disabled={busy}>
              {busy ? 'Saving...' : editingId ? 'Save field' : 'Create field'}
              {!busy && <Icon name="arrow" size={16} />}
            </button>
          </div>
        </form>
      </section>

      <section className="content-panel field-list-panel">
        <div className="panel-heading inline">
          <div>
            <span>Workspace fields</span>
            <h2>
              {fields.length} active {fields.length === 1 ? 'field' : 'fields'}
            </h2>
          </div>
        </div>

        {fields.length === 0 ? (
          <div className="empty-state compact">
            <Icon name="archive" size={24} />
            <h3>No custom fields yet</h3>
            <p>Create one to extend your prospect form.</p>
          </div>
        ) : (
          <div className="field-list">
            {fields.map((field) => (
              <article key={field.id}>
                <div>
                  <span className="field-type">{field.field_type}</span>
                  <h3>{field.label}</h3>
                  <p>{field.key}</p>
                  {(field.options || []).length > 0 && (
                    <small>{field.options.join(' · ')}</small>
                  )}
                </div>
                <div className="row-actions">
                  <button
                    type="button"
                    className="icon-button"
                    aria-label={`Edit ${field.label}`}
                    onClick={() => beginEdit(field)}
                  >
                    <Icon name="edit" />
                  </button>
                  <button
                    type="button"
                    className="icon-button danger"
                    aria-label={`Deactivate ${field.label}`}
                    onClick={() => onDeactivate(field)}
                  >
                    <Icon name="trash" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
