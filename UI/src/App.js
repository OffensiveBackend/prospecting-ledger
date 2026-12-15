import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import './App.css';
import {
  createCustomField,
  createProspect,
  deactivateCustomField,
  deleteProspect,
  downloadProspectsCsv,
  listCustomFields,
  listProspects,
  updateCustomField,
  updateProspect,
} from './api';
import CustomFields from './components/CustomFields';
import ProspectForm from './components/ProspectForm';
import { ProspectCards, ProspectTable } from './components/ProspectViews';
import Sidebar from './components/Sidebar';
import {
  firebaseConfigError,
  observeAuth,
  signInWithGoogle,
  signOutUser,
} from './firebaseClient';
import { Icon } from './icons';

const initialFilters = {
  search: '',
  platform: '',
  occupation: '',
  niche: '',
  website_status: '',
  approached: '',
  responded: '',
  got_gig: '',
};

const websiteStatuses = [
  ['not_checked', 'Not checked'],
  ['no_domain', 'No domain'],
  ['link_in_bio_only', 'Link-in-bio only'],
  ['professional_website', 'Professional website'],
  ['needs_improvement', 'Needs improvement'],
];

function App() {
  const [user, setUser] = useState(undefined);
  const [activeView, setActiveView] = useState('prospects');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState(
    () => localStorage.getItem('prospect-ledger-theme') || 'dark',
  );
  const [prospects, setProspects] = useState([]);
  const [fields, setFields] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [draftFilters, setDraftFilters] = useState(initialFilters);
  const [mobileGroup, setMobileGroup] = useState('platform');
  const [knownOptions, setKnownOptions] = useState({
    platforms: [],
    occupations: [],
    niches: [],
  });
  const [page, setPage] = useState({ total: 0, limit: 50, offset: 0 });
  const [selectedProspect, setSelectedProspect] = useState(null);
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const noticeTimerRef = useRef(null);
  const prospectsRequestRef = useRef(0);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('prospect-ledger-theme', theme);
  }, [theme]);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) {
        window.clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    return observeAuth((authenticatedUser) => {
      setUser(authenticatedUser);
      setError('');
    });
  }, []);

  const loadProspects = useCallback(async () => {
    if (!user) {
      return;
    }

    const requestId = ++prospectsRequestRef.current;
    setLoading(true);
    setError('');

    try {
      const result = await listProspects(user, {
        ...filters,
        limit: 50,
        offset: page.offset,
      });

      if (requestId !== prospectsRequestRef.current) {
        return;
      }

      if (
        result.items.length === 0 &&
        result.total > 0 &&
        result.offset >= result.total
      ) {
        const lastOffset = Math.max(
          0,
          Math.floor((result.total - 1) / result.limit) * result.limit,
        );
        if (lastOffset !== page.offset) {
          setPage({
            total: result.total,
            limit: result.limit,
            offset: lastOffset,
          });
          return;
        }
      }

      setProspects(result.items);
      setKnownOptions((current) => {
        const merge = (existing, key) =>
          [
            ...new Set([
              ...existing,
              ...result.items.map((prospect) => prospect[key]).filter(Boolean),
            ]),
          ].sort((a, b) => a.localeCompare(b));

        return {
          platforms: merge(current.platforms, 'platform'),
          occupations: merge(current.occupations, 'occupation'),
          niches: merge(current.niches, 'niche'),
        };
      });
      setPage({
        total: result.total,
        limit: result.limit,
        offset: result.offset,
      });
    } catch (loadError) {
      if (requestId === prospectsRequestRef.current) {
        setError(loadError.message);
      }
    } finally {
      if (requestId === prospectsRequestRef.current) {
        setLoading(false);
      }
    }
  }, [filters, page.offset, user]);

  const loadFields = useCallback(async () => {
    if (!user) {
      return;
    }

    try {
      const result = await listCustomFields(user);
      setFields(result);
    } catch (loadError) {
      setError(loadError.message);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      loadProspects();
    }
  }, [loadProspects, user]);

  useEffect(() => {
    if (user) {
      loadFields();
    }
  }, [loadFields, user]);

  const options = useMemo(() => {
    const mergeActive = (values, draftValue, appliedValue) =>
      [...new Set([...values, draftValue, appliedValue].filter(Boolean))].sort(
        (a, b) => a.localeCompare(b),
      );

    return {
      platforms: mergeActive(
        knownOptions.platforms,
        draftFilters.platform,
        filters.platform,
      ),
      occupations: mergeActive(
        knownOptions.occupations,
        draftFilters.occupation,
        filters.occupation,
      ),
      niches: mergeActive(knownOptions.niches, draftFilters.niche, filters.niche),
    };
  }, [draftFilters, filters, knownOptions]);

  function showNotice(message) {
    if (noticeTimerRef.current) {
      window.clearTimeout(noticeTimerRef.current);
    }
    setNotice(message);
    noticeTimerRef.current = window.setTimeout(() => {
      setNotice('');
      noticeTimerRef.current = null;
    }, 3200);
  }

  async function handleSignIn() {
    setError('');

    try {
      await signInWithGoogle();
    } catch (signInError) {
      setError(signInError.message);
    }
  }

  async function handleSignOut() {
    setError('');
    try {
      await signOutUser();
      setProspects([]);
      setFields([]);
      setKnownOptions({ platforms: [], occupations: [], niches: [] });
      setFilters(initialFilters);
      setDraftFilters(initialFilters);
      setPage({ total: 0, limit: 50, offset: 0 });
      setSelectedProspect(null);
      setActiveView('prospects');
      setSidebarOpen(false);
    } catch (signOutError) {
      setError(signOutError.message);
    }
  }

  function applyFilters(event) {
    event.preventDefault();
    setPage((current) => ({ ...current, offset: 0 }));
    setFilters(draftFilters);
  }

  function clearFilters() {
    setDraftFilters(initialFilters);
    setFilters(initialFilters);
    setPage((current) => ({ ...current, offset: 0 }));
  }

  function updateDraftFilter(event) {
    const { name, value } = event.target;
    setDraftFilters((current) => ({ ...current, [name]: value }));
  }

  async function handleProspectSubmit(payload) {
    setBusy(true);
    setError('');

    try {
      if (selectedProspect) {
        await updateProspect(user, selectedProspect.id, payload);
        showNotice('Prospect updated.');
      } else {
        await createProspect(user, payload);
        showNotice('Prospect saved.');
      }

      setSelectedProspect(null);
      setActiveView('prospects');
      await loadProspects();
    } finally {
      setBusy(false);
    }
  }

  async function handleStatusChange(prospectId, field, value) {
    setUpdatingId(prospectId);
    setError('');

    try {
      await updateProspect(user, prospectId, { [field]: value });
      await loadProspects();
    } catch (updateError) {
      setError(updateError.message);
    } finally {
      setUpdatingId((current) => (current === prospectId ? null : current));
    }
  }

  async function handleDelete(prospect) {
    const confirmed = window.confirm(
      `Delete ${prospect.name || `@${prospect.handle}`}? This cannot be undone.`,
    );

    if (!confirmed) {
      return;
    }

    setBusy(true);
    setError('');

    try {
      await deleteProspect(user, prospect.id);
      showNotice('Prospect deleted.');
      await loadProspects();
    } catch (deleteError) {
      setError(deleteError.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleExport() {
    setBusy(true);
    setError('');

    try {
      await downloadProspectsCsv(user);
      showNotice('CSV exported.');
    } catch (exportError) {
      setError(exportError.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleCreateField(payload) {
    setBusy(true);
    try {
      await createCustomField(user, payload);
      await loadFields();
      showNotice('Custom field created.');
    } finally {
      setBusy(false);
    }
  }

  async function handleUpdateField(fieldId, payload) {
    setBusy(true);
    try {
      await updateCustomField(user, fieldId, payload);
      await loadFields();
      showNotice('Custom field updated.');
    } finally {
      setBusy(false);
    }
  }

  async function handleDeactivateField(field) {
    const confirmed = window.confirm(`Deactivate "${field.label}"?`);
    if (!confirmed) {
      return;
    }

    setBusy(true);
    setError('');
    try {
      await deactivateCustomField(user, field.id);
      await loadFields();
      showNotice('Custom field deactivated.');
    } catch (deactivateError) {
      setError(deactivateError.message);
    } finally {
      setBusy(false);
    }
  }

  function editProspect(prospect) {
    setSelectedProspect(prospect);
    setActiveView('add');
  }

  function navigate(view) {
    if (view === 'add') {
      setSelectedProspect(null);
    }
    setActiveView(view);
  }

  function changePage(direction) {
    const nextOffset = Math.max(
      0,
      page.offset + direction * page.limit,
    );
    setPage((current) => ({ ...current, offset: nextOffset }));
  }

  if (user === undefined) {
    return (
      <div className="app-loading">
        <span className="brand-mark">P</span>
        <p>Preparing your workspace...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <main className="auth-screen">
        <section className="auth-card" aria-labelledby="auth-heading">
          <header className="auth-brand">
            <span className="brand-mark">P</span>
            <span>Prospect Ledger</span>
          </header>

          <div className="auth-copy">
            <p className="eyebrow">Private workspace</p>
            <h1 id="auth-heading">Welcome to your ledger.</h1>
            <p>
              Turn scattered prospect research into a clear, organized path to
              meaningful work.
            </p>
          </div>

          {firebaseConfigError && (
            <div className="inline-alert error">
              Firebase configuration is incomplete: {firebaseConfigError}.
            </div>
          )}
          {error && <div className="inline-alert error">{error}</div>}

          <button
            type="button"
            className="google-button"
            onClick={handleSignIn}
            disabled={Boolean(firebaseConfigError)}
          >
            <span className="google-mark" aria-hidden="true">G</span>
            <span>Continue with Google</span>
          </button>

          <p className="auth-note">
            New here or returning? Continuing with Google creates your account
            on your first visit and signs you back in thereafter.
          </p>

          <footer className="auth-footer">
            <span>Research</span>
            <span>Outreach</span>
            <span>Opportunity</span>
          </footer>
        </section>
      </main>
    );
  }

  return (
    <div className="app-shell">
      <Sidebar
        activeView={activeView}
        onNavigate={navigate}
        onExport={handleExport}
        onSignOut={handleSignOut}
        user={user}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="workspace">
        <header className="topbar">
          <button
            type="button"
            className="icon-button mobile-menu"
            aria-label="Open navigation"
            onClick={() => setSidebarOpen(true)}
          >
            <Icon name="menu" />
          </button>
          <div>
            <span>Private workspace</span>
            <strong>{viewTitle(activeView)}</strong>
          </div>
          <div className="topbar-actions">
            <button
              type="button"
              className="icon-button"
              aria-label={`Use ${theme === 'dark' ? 'light' : 'dark'} theme`}
              onClick={() =>
                setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
              }
            >
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
            </button>
            <button
              type="button"
              className="button compact primary"
              onClick={() => navigate('add')}
            >
              <Icon name="add" size={16} />
              <span>New prospect</span>
            </button>
          </div>
        </header>

        {error && (
          <div className="app-alert error" role="alert">
            {error}
            <button type="button" onClick={() => setError('')}>
              <Icon name="close" size={16} />
            </button>
          </div>
        )}

        {notice && (
          <div className="toast" role="status">
            <Icon name="check" size={16} />
            {notice}
          </div>
        )}

        {activeView === 'prospects' && (
          <ProspectsView
            prospects={prospects}
            filters={draftFilters}
            appliedFilters={filters}
            options={options}
            page={page}
            loading={loading}
            mobileGroup={mobileGroup}
            setMobileGroup={setMobileGroup}
            onFilterChange={updateDraftFilter}
            onApplyFilters={applyFilters}
            onClearFilters={clearFilters}
            onEdit={editProspect}
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
            onPageChange={changePage}
            updatingId={updatingId}
          />
        )}

        {activeView === 'add' && (
          <section className="page form-page">
            <div className="page-heading">
              <div>
                <p className="eyebrow">
                  {selectedProspect ? 'Update record' : 'New opportunity'}
                </p>
                <h1>{selectedProspect ? 'Edit prospect' : 'Add a prospect'}</h1>
                <p>
                  Capture the account, evidence, and outreach state in one
                  deliberate record.
                </p>
              </div>
            </div>
            <ProspectForm
              fields={fields}
              prospect={selectedProspect}
              onSubmit={handleProspectSubmit}
              onCancel={() => {
                setSelectedProspect(null);
                setActiveView('prospects');
              }}
              submitting={busy}
            />
          </section>
        )}

        {activeView === 'fields' && (
          <section className="page">
            <div className="page-heading">
              <div>
                <p className="eyebrow">Workspace schema</p>
                <h1>Custom fields</h1>
                <p>
                  Shape the ledger around the details that matter to your
                  prospecting process.
                </p>
              </div>
            </div>
            <CustomFields
              fields={fields}
              onCreate={handleCreateField}
              onUpdate={handleUpdateField}
              onDeactivate={handleDeactivateField}
              busy={busy}
            />
          </section>
        )}

        {activeView === 'settings' && (
          <SettingsView
            user={user}
            theme={theme}
            setTheme={setTheme}
            onSignOut={handleSignOut}
          />
        )}
      </main>
    </div>
  );
}

function viewTitle(view) {
  return {
    prospects: 'Prospect overview',
    add: 'Prospect entry',
    fields: 'Custom fields',
    settings: 'Settings',
  }[view];
}

function ProspectsView({
  prospects,
  filters,
  appliedFilters,
  options,
  page,
  loading,
  mobileGroup,
  setMobileGroup,
  onFilterChange,
  onApplyFilters,
  onClearFilters,
  onEdit,
  onDelete,
  onStatusChange,
  onPageChange,
  updatingId,
}) {
  const draftFilterCount = Object.values(filters).filter(Boolean).length;
  const appliedFilterCount = Object.values(appliedFilters).filter(Boolean).length;
  const hasAnyFilters = draftFilterCount > 0 || appliedFilterCount > 0;

  return (
    <section className="page prospects-page">
      <div className="page-heading overview-heading">
        <div>
          <p className="eyebrow">Prospect intelligence</p>
          <h1>Your opportunity ledger</h1>
          <p>
            Search, filter, and move every prospect from first contact to
            opportunity.
          </p>
        </div>
        <div className="metric">
          <span>{page.total}</span>
          <small>Saved prospects</small>
        </div>
      </div>

      <form className="filter-bar" onSubmit={onApplyFilters}>
        <label className="search-field">
          <Icon name="search" />
          <input
            name="search"
            value={filters.search}
            onChange={onFilterChange}
            placeholder="Search handle, name, niche..."
          />
        </label>

        <label>
          <span>Platform</span>
          <select
            name="platform"
            value={filters.platform}
            onChange={onFilterChange}
          >
            <option value="">All platforms</option>
            {options.platforms.map((platform) => (
              <option key={platform} value={platform}>
                {platform}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>Occupation</span>
          <select
            name="occupation"
            value={filters.occupation}
            onChange={onFilterChange}
          >
            <option value="">All occupations</option>
            {options.occupations.map((occupation) => (
              <option key={occupation} value={occupation}>
                {occupation}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>Niche</span>
          <select name="niche" value={filters.niche} onChange={onFilterChange}>
            <option value="">All niches</option>
            {options.niches.map((niche) => (
              <option key={niche} value={niche}>
                {niche}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>Website</span>
          <select
            name="website_status"
            value={filters.website_status}
            onChange={onFilterChange}
          >
            <option value="">Any status</option>
            {websiteStatuses.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>Approached</span>
          <select
            name="approached"
            value={filters.approached}
            onChange={onFilterChange}
          >
            <option value="">Any</option>
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
        </label>

        <label>
          <span>Responded</span>
          <select
            name="responded"
            value={filters.responded}
            onChange={onFilterChange}
          >
            <option value="">Any</option>
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
        </label>

        <label>
          <span>Got a gig</span>
          <select
            name="got_gig"
            value={filters.got_gig}
            onChange={onFilterChange}
          >
            <option value="">Any</option>
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
        </label>

        <div className="filter-actions">
          <button type="submit" className="button primary">
            <Icon name="filter" size={16} />
            Apply
          </button>
          {hasAnyFilters && (
            <button type="button" className="text-button" onClick={onClearFilters}>
              Clear
            </button>
          )}
        </div>
      </form>

      <div className="mobile-group-switcher">
        <span>Group by</span>
        <button
          type="button"
          className={mobileGroup === 'platform' ? 'active' : ''}
          onClick={() => setMobileGroup('platform')}
        >
          Platform
        </button>
        <button
          type="button"
          className={mobileGroup === 'occupation' ? 'active' : ''}
          onClick={() => setMobileGroup('occupation')}
        >
          Occupation
        </button>
      </div>

      {loading ? (
        <div className="loading-state">
          <span />
          <p>Loading prospects...</p>
        </div>
      ) : prospects.length === 0 ? (
        <div className="empty-state">
          <Icon name="grid" size={28} />
          <h2>No prospects found</h2>
          <p>
            {appliedFilterCount
              ? 'Try removing one of your filters.'
              : 'Add your first prospect to begin the ledger.'}
          </p>
        </div>
      ) : (
        <>
          <div className="desktop-view">
            <ProspectTable
              prospects={prospects}
              onEdit={onEdit}
              onDelete={onDelete}
              onStatusChange={onStatusChange}
              updatingId={updatingId}
            />
          </div>
          <div className="mobile-view">
            <ProspectCards
              prospects={prospects}
              groupBy={mobileGroup}
              onEdit={onEdit}
              onDelete={onDelete}
              onStatusChange={onStatusChange}
              updatingId={updatingId}
            />
          </div>
        </>
      )}

      {page.total > page.limit && (
        <div className="pagination">
          <button
            type="button"
            className="button secondary"
            disabled={page.offset === 0}
            onClick={() => onPageChange(-1)}
          >
            Previous
          </button>
          <span>
            {page.offset + 1}–{Math.min(page.offset + page.limit, page.total)} of{' '}
            {page.total}
          </span>
          <button
            type="button"
            className="button secondary"
            disabled={page.offset + page.limit >= page.total}
            onClick={() => onPageChange(1)}
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
}

function SettingsView({ user, theme, setTheme, onSignOut }) {
  return (
    <section className="page settings-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Personal workspace</p>
          <h1>Settings</h1>
          <p>Manage appearance and account preferences.</p>
        </div>
      </div>

      <div className="settings-grid">
        <section className="content-panel">
          <div className="panel-heading">
            <span>Appearance</span>
            <h2>Choose your atmosphere</h2>
            <p>The interface remembers your preference on this device.</p>
          </div>
          <div className="theme-options">
            {[
              ['dark', 'Dark', 'moon'],
              ['light', 'Light', 'sun'],
            ].map(([value, label, icon]) => (
              <button
                type="button"
                key={value}
                className={theme === value ? 'active' : ''}
                onClick={() => setTheme(value)}
              >
                <Icon name={icon} />
                <span>{label}</span>
                {theme === value && <Icon name="check" size={16} />}
              </button>
            ))}
          </div>
        </section>

        <section className="content-panel account-panel">
          <div className="panel-heading">
            <span>Account</span>
            <h2>Signed in with Google</h2>
          </div>
          <div className="account-profile">
            <div className="avatar large">
              {user.photoURL ? (
                <img src={user.photoURL} alt="" referrerPolicy="no-referrer" />
              ) : (
                <Icon name="user" />
              )}
            </div>
            <div>
              <strong>{user.displayName || 'Prospect manager'}</strong>
              <p>{user.email}</p>
            </div>
          </div>
          <button type="button" className="button secondary" onClick={onSignOut}>
            Sign out
          </button>
        </section>
      </div>
    </section>
  );
}

export default App;
