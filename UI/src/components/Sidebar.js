import { useEffect } from 'react';
import BrandMark from './BrandMark';
import { Icon } from '../icons';

const navigation = [
  { id: 'prospects', label: 'Prospects', icon: 'grid' },
  { id: 'add', label: 'Add prospect', icon: 'add' },
  { id: 'fields', label: 'Custom fields', icon: 'archive' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
];

export default function Sidebar({
  activeView,
  onNavigate,
  onExport,
  onSignOut,
  user,
  open,
  onClose,
}) {
  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, open]);

  const initials = (user?.displayName || user?.email || 'U')
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      <button
        type="button"
        className={`sidebar-backdrop ${open ? 'is-visible' : ''}`}
        aria-label="Close navigation"
        onClick={onClose}
      />
      <aside className={`sidebar ${open ? 'is-open' : ''}`}>
        <div className="brand">
          <BrandMark />
          <span>
            <strong>Prospect Ledger</strong>
            <small>Freelance workspace</small>
          </span>
          <button
            type="button"
            className="icon-button sidebar-close"
            aria-label="Close navigation"
            onClick={onClose}
          >
            <Icon name="close" />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Primary navigation">
          <p className="sidebar-label">Workspace</p>
          {navigation.map((item) => (
            <button
              type="button"
              key={item.id}
              className={`nav-item ${activeView === item.id ? 'active' : ''}`}
              onClick={() => {
                onNavigate(item.id);
                onClose();
              }}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
              {activeView === item.id && <span className="nav-dot" />}
            </button>
          ))}
          <button
            type="button"
            className="nav-item"
            onClick={() => {
              onExport();
              onClose();
            }}
          >
            <Icon name="download" />
            <span>Export CSV</span>
          </button>
        </nav>

        <div className="sidebar-account">
          <div className="avatar">
            {user?.photoURL ? (
              <img src={user.photoURL} alt="" referrerPolicy="no-referrer" />
            ) : (
              initials
            )}
          </div>
          <div className="account-copy">
            <strong>{user?.displayName || 'Prospect manager'}</strong>
            <span>{user?.email}</span>
          </div>
          <button
            type="button"
            className="icon-button"
            aria-label="Sign out"
            title="Sign out"
            onClick={onSignOut}
          >
            <Icon name="arrow" />
          </button>
        </div>
      </aside>
    </>
  );
}
