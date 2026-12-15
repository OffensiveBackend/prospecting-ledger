import { useEffect, useMemo, useState } from 'react';
import { Icon } from '../icons';

const platforms = ['instagram', 'tiktok', 'facebook', 'youtube', 'linkedin', 'x'];

const websiteStatuses = [
  ['not_checked', 'Not checked'],
  ['no_domain', 'No domain'],
  ['link_in_bio_only', 'Link-in-bio only'],
  ['professional_website', 'Professional website'],
  ['needs_improvement', 'Needs improvement'],
];

const emptyForm = {
  platform: 'instagram',
  customPlatform: '',
  handle: '',
  name: '',
  follower_count: '',
  occupation: '',
  niche: '',
  kenya_evidence: '',
  commercial_evidence: '',
  website_status: 'not_checked',
  recent_activity: '',
  verification_date: '',
  approached: false,
  responded: false,
  got_gig: false,
};

function normalizeDateInput(value) {
  if (!value) {
    return '';
  }
  const match = String(value).match(/^(\d{4}-\d{2}-\d{2})/);
  return match ? match[1] : String(value);
}

function fieldInputValue(field, value) {
  if (field.field_type === 'boolean') {
    return Boolean(value);
  }

  if (field.field_type === 'date') {
    return normalizeDateInput(value);
  }

  if (field.field_type === 'number') {
    return value === '' || value === null || value === undefined
      ? ''
      : String(value);
  }

  return value ?? '';
}

export default function ProspectForm({
  fields,
  prospect,
  onSubmit,
  onCancel,
  submitting,
}) {
  const [form, setForm] = useState(emptyForm);
  const [customValues, setCustomValues] = useState({});
  const [error, setError] = useState('');

  useEffect(() => {
    setError('');
    if (!prospect) {
      setForm(emptyForm);
      setCustomValues({});
      return;
    }

    const rawPlatform = (prospect.platform || '').toLowerCase();
    const knownPlatform = platforms.includes(rawPlatform);
    setForm({
      platform: knownPlatform ? rawPlatform : 'other',
      customPlatform: knownPlatform ? '' : prospect.platform || '',
      handle: prospect.handle ?? '',
      name: prospect.name ?? '',
      follower_count:
        prospect.follower_count === null || prospect.follower_count === undefined
          ? ''
          : String(prospect.follower_count),
      occupation: prospect.occupation ?? '',
      niche: prospect.niche ?? '',
      kenya_evidence: prospect.kenya_evidence ?? '',
      commercial_evidence: prospect.commercial_evidence ?? '',
      website_status: prospect.website_status || 'not_checked',
      recent_activity: prospect.recent_activity ?? '',
      verification_date: normalizeDateInput(prospect.verification_date),
      approached: Boolean(prospect.approached),
      responded: Boolean(prospect.responded),
      got_gig: Boolean(prospect.got_gig),
    });

    const nextCustomValues = { ...(prospect.custom_fields || {}) };
    fields.forEach((field) => {
      if (field.key in nextCustomValues) {
        nextCustomValues[field.key] = fieldInputValue(
          field,
          nextCustomValues[field.key],
        );
      }
    });
    setCustomValues(nextCustomValues);
  }, [fields, prospect]);

  const activeFields = useMemo(
    () => fields.filter((field) => field.is_active),
    [fields],
  );

  function updateField(event) {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }

  function updateCustomField(field, value) {
    setCustomValues((current) => ({
      ...current,
      [field.key]: field.field_type === 'boolean' ? Boolean(value) : value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    const platform =
      form.platform === 'other'
        ? form.customPlatform
            .trim()
            .toLowerCase()
            .replace(/\s+/g, '-')
            .replace(/[^a-z0-9_-]/g, '')
        : form.platform;

    if (!platform) {
      setError('Add a platform name.');
      return;
    }

    const handle = form.handle.trim().replace(/^@+/, '');
    if (!handle) {
      setError('Add a handle.');
      return;
    }

    let followerCount = null;
    if (form.follower_count !== '') {
      followerCount = Number(form.follower_count);
      if (!Number.isFinite(followerCount) || followerCount < 0) {
        setError('Follower count must be a valid non-negative number.');
        return;
      }
    }

    const sanitizedCustomFields = { ...customValues };
    for (const field of activeFields) {
      const rawValue = sanitizedCustomFields[field.key];

      if (field.field_type === 'boolean') {
        sanitizedCustomFields[field.key] = Boolean(rawValue);
        continue;
      }

      if (rawValue === '' || rawValue === null || rawValue === undefined) {
        if (field.is_required) {
          setError(`${field.label} is required.`);
          return;
        }
        delete sanitizedCustomFields[field.key];
        continue;
      }

      if (field.field_type === 'number') {
        const parsed = Number(rawValue);
        if (!Number.isFinite(parsed)) {
          setError(`${field.label} must be a valid number.`);
          return;
        }
        sanitizedCustomFields[field.key] = parsed;
      }
    }

    const payload = {
      platform,
      handle,
      name: form.name.trim(),
      follower_count: followerCount,
      occupation: form.occupation.trim(),
      niche: form.niche.trim(),
      kenya_evidence: form.kenya_evidence.trim(),
      commercial_evidence: form.commercial_evidence.trim(),
      website_status: form.website_status || 'not_checked',
      recent_activity: form.recent_activity.trim(),
      verification_date: form.verification_date || null,
      approached: Boolean(form.approached),
      responded: Boolean(form.responded),
      got_gig: Boolean(form.got_gig),
      custom_fields: sanitizedCustomFields,
    };

    try {
      await onSubmit(payload);
    } catch (submitError) {
      setError(submitError.message);
    }
  }

  return (
    <form className="prospect-form" onSubmit={handleSubmit}>
      <div className="form-section">
        <div className="section-heading">
          <span>01</span>
          <div>
            <h2>Account</h2>
            <p>Identify the prospect and the platform where they were found.</p>
          </div>
        </div>

        <div className="form-grid">
          <label>
            <span>Platform</span>
            <select name="platform" value={form.platform} onChange={updateField}>
              {platforms.map((platform) => (
                <option key={platform} value={platform}>
                  {platform.charAt(0).toUpperCase() + platform.slice(1)}
                </option>
              ))}
              <option value="other">Other</option>
            </select>
          </label>

          {form.platform === 'other' && (
            <label>
              <span>Custom platform</span>
              <input
                name="customPlatform"
                value={form.customPlatform}
                onChange={updateField}
                placeholder="e.g. pinterest"
                required
              />
            </label>
          )}

          <label>
            <span>Handle</span>
            <input
              name="handle"
              value={form.handle}
              onChange={updateField}
              placeholder="@creator"
              required
            />
          </label>

          <label>
            <span>Creator name</span>
            <input
              name="name"
              value={form.name}
              onChange={updateField}
              placeholder="Full name"
            />
          </label>

          <label>
            <span>Followers</span>
            <input
              type="number"
              min="0"
              name="follower_count"
              value={form.follower_count}
              onChange={updateField}
              placeholder="12500"
            />
          </label>

          <label>
            <span>Occupation</span>
            <input
              name="occupation"
              value={form.occupation}
              onChange={updateField}
              placeholder="Influencer, educator..."
            />
          </label>

          <label>
            <span>Niche</span>
            <input
              name="niche"
              value={form.niche}
              onChange={updateField}
              placeholder="Technology, beauty..."
            />
          </label>

          <label>
            <span>Website status</span>
            <select
              name="website_status"
              value={form.website_status}
              onChange={updateField}
            >
              {websiteStatuses.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="form-section">
        <div className="section-heading">
          <span>02</span>
          <div>
            <h2>Evidence</h2>
            <p>Record what makes this prospect relevant and commercially viable.</p>
          </div>
        </div>

        <div className="form-grid">
          <label className="span-two">
            <span>Kenya evidence</span>
            <textarea
              name="kenya_evidence"
              value={form.kenya_evidence}
              onChange={updateField}
              placeholder="Location, audience, or other Kenya evidence"
              rows="3"
            />
          </label>

          <label className="span-two">
            <span>Commercial evidence</span>
            <textarea
              name="commercial_evidence"
              value={form.commercial_evidence}
              onChange={updateField}
              placeholder="Sponsors, bookings, sales, or business activity"
              rows="3"
            />
          </label>

          <label className="span-two">
            <span>Recent activity</span>
            <textarea
              name="recent_activity"
              value={form.recent_activity}
              onChange={updateField}
              placeholder="Recent posts, launches, or opportunities"
              rows="3"
            />
          </label>

          <label>
            <span>Verification date</span>
            <input
              type="date"
              name="verification_date"
              value={form.verification_date}
              onChange={updateField}
            />
          </label>
        </div>
      </div>

      <div className="form-section">
        <div className="section-heading">
          <span>03</span>
          <div>
            <h2>Outreach status</h2>
            <p>Each stage is tracked independently.</p>
          </div>
        </div>

        <div className="status-options">
          {[
            ['approached', 'Approached'],
            ['responded', 'Responded'],
            ['got_gig', 'Got a gig'],
          ].map(([name, label]) => (
            <label className="check-card" key={name}>
              <input
                type="checkbox"
                name={name}
                checked={form[name]}
                onChange={updateField}
              />
              <span className="check-mark">
                {form[name] && <Icon name="check" size={15} />}
              </span>
              <span>{label}</span>
            </label>
          ))}
        </div>
      </div>

      {activeFields.length > 0 && (
        <div className="form-section">
          <div className="section-heading">
            <span>04</span>
            <div>
              <h2>Custom details</h2>
              <p>Fields defined in your workspace settings.</p>
            </div>
          </div>

          <div className="form-grid">
            {activeFields.map((field) => (
              <CustomFieldInput
                key={field.id}
                field={field}
                value={customValues[field.key]}
                onChange={updateCustomField}
              />
            ))}
          </div>
        </div>
      )}

      {error && <div className="inline-alert error">{error}</div>}

      <div className="form-actions">
        {onCancel && (
          <button type="button" className="button secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button type="submit" className="button primary" disabled={submitting}>
          {submitting ? 'Saving...' : prospect ? 'Save changes' : 'Save prospect'}
          {!submitting && <Icon name="arrow" size={16} />}
        </button>
      </div>
    </form>
  );
}

function CustomFieldInput({ field, value, onChange }) {
  const common = {
    value: value ?? '',
    required: field.is_required,
    onChange: (event) => onChange(field, event.target.value),
  };

  return (
    <label className={field.field_type === 'text' ? 'span-two' : ''}>
      <span>
        {field.label}
        {field.is_required && <em> Required</em>}
      </span>
      {field.field_type === 'select' && (
        <select {...common}>
          <option value="">Select one</option>
          {(field.options || []).map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      )}
      {field.field_type === 'boolean' && (
        <span className="toggle-line">
          <input
            type="checkbox"
            checked={Boolean(value)}
            onChange={(event) => onChange(field, event.target.checked)}
          />
          <span>{value ? 'Yes' : 'No'}</span>
        </span>
      )}
      {field.field_type === 'date' && <input type="date" {...common} />}
      {field.field_type === 'number' && (
        <input type="number" step="any" {...common} />
      )}
      {field.field_type === 'text' && <input type="text" {...common} />}
    </label>
  );
}
