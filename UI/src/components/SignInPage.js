import { firebaseConfigError } from '../firebaseClient';
import BrandMark from './BrandMark';

function RouteLink({ href, onNavigate, children }) {
  return (
    <a
      href={href}
      onClick={(event) => {
        if (
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }
        event.preventDefault();
        onNavigate(href);
      }}
    >
      {children}
    </a>
  );
}

export default function SignInPage({ error, onSignIn, onNavigate }) {
  return (
    <main className="auth-screen">
      <section className="auth-card" aria-labelledby="auth-heading">
        <header className="auth-brand">
          <RouteLink href="/" onNavigate={onNavigate}>
            <BrandMark />
            <span>Prospecting Ledger</span>
          </RouteLink>
        </header>

        <div className="auth-copy">
          <p className="eyebrow">Your private workspace</p>
          <h1 id="auth-heading">Welcome to your ledger.</h1>
          <p>
            Bring your prospect research together and make each next step
            easier to see.
          </p>
        </div>

        {firebaseConfigError && (
          <div className="inline-alert error">
            Firebase configuration is incomplete: {firebaseConfigError}.
          </div>
        )}
        {error && <div className="inline-alert error" role="alert">{error}</div>}

        <button
          type="button"
          className="google-button"
          onClick={onSignIn}
          disabled={Boolean(firebaseConfigError)}
        >
          <span className="google-mark" aria-hidden="true">G</span>
          <span>Continue with Google</span>
        </button>

        <p className="auth-note">
          New here or returning? Continue with Google to create your account or
          sign back in.
        </p>

        <footer className="auth-footer">
          <span>Research</span>
          <span>Outreach</span>
          <span>Opportunity</span>
        </footer>
        <RouteLink href="/" onNavigate={onNavigate} className="auth-home-link">
          Back to homepage
        </RouteLink>
      </section>
    </main>
  );
}
