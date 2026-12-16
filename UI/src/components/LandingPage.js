import { useState } from 'react';
import BrandMark from './BrandMark';

const previewRows = [
  {
    name: 'Northline Studio',
    detail: 'Brand strategy',
    platform: 'LinkedIn',
    website: 'Needs improvement',
    statuses: [],
  },
  {
    name: 'Morrow & Field',
    detail: 'Independent retail',
    platform: 'Behance',
    website: 'Professional website',
    statuses: ['Approached', 'Responded'],
  },
  {
    name: 'Akin Creative',
    detail: 'Digital production',
    platform: 'Upwork',
    website: 'Not checked',
    statuses: ['Approached', 'Responded', 'Got a gig'],
  },
];

const workflow = [
  {
    number: '01',
    title: 'Discover',
    description:
      'Find potential clients through the channels that make sense for your work.',
  },
  {
    number: '02',
    title: 'Capture',
    description:
      'Keep the useful details, source, and research context together in one record.',
  },
  {
    number: '03',
    title: 'Qualify',
    description:
      'Organize opportunities by fit, platform, or the criteria you care about.',
  },
  {
    number: '04',
    title: 'Follow through',
    description:
      'Track outreach and responses, and give every promising lead a next step.',
  },
];

const googleQueries = [
  {
    title: 'Find Kenyan lifestyle creators',
    query:
      'site:instagram.com/ ("Kenyan lifestyle creator" OR "Kenyan lifestyle influencer")',
  },
  {
    title: 'Find creators open to collaborations',
    query:
      'site:instagram.com/ ("Kenyan influencer" OR "Kenyan content creator") ("paid partnership" OR "work with me" OR "collabs")',
  },
  {
    title: 'Explore Kenyan entertainment creators',
    query:
      'site:instagram.com/ ("Kenyan comedian" OR "Kenyan entertainer" OR "content creator Kenya")',
  },
  {
    title: 'Search by Nairobi neighbourhood',
    query:
      'site:instagram.com/ ("Nairobi" OR "Westlands" OR "Kilimani") ("influencer" OR "content creator" OR "brand ambassador")',
  },
  {
    title: 'Verify a creator’s professional presence',
    query: '"CREATOR FULL NAME" (website OR official OR portfolio OR bookings)',
  },
];

function RouteLink({ href, onNavigate, className, children }) {
  return (
    <a
      href={href}
      className={className}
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

export default function LandingPage({ onNavigate }) {
  const [copiedQuery, setCopiedQuery] = useState('');
  const [copyError, setCopyError] = useState('');

  async function copyQuery(title, query) {
    if (!navigator.clipboard?.writeText) {
      setCopiedQuery('');
      setCopyError(
        'Clipboard access was unavailable. Select the query to copy it manually.',
      );
      return;
    }

    try {
      await navigator.clipboard.writeText(query);
      setCopiedQuery(title);
      setCopyError('');
    } catch {
      setCopiedQuery('');
      setCopyError(
        'Clipboard access was unavailable. Select the query to copy it manually.',
      );
    }
  }

  return (
    <div className="landing-shell">
      <header className="landing-header">
        <RouteLink
          href="/"
          onNavigate={onNavigate}
          className="landing-brand"
        >
          <BrandMark />
          <span>Prospecting Ledger</span>
        </RouteLink>

        <nav className="landing-nav" aria-label="Main navigation">
          <a href="#workflow">How it works</a>
          <a href="#research">Research methods</a>
          <RouteLink
            href="/sign-in"
            onNavigate={onNavigate}
            className="landing-nav-cta"
          >
            Sign in
          </RouteLink>
        </nav>
      </header>

      <main>
        <section className="landing-hero">
          <p className="landing-eyebrow">A considered approach to prospecting</p>
          <h1>Turn prospect research into a pipeline you can trust.</h1>
          <p className="landing-lede">
            One private place to capture promising leads, keep context close,
            and follow up with purpose—whatever channel you use to find them.
          </p>
          <div className="landing-hero-actions">
            <a href="#workflow" className="landing-button landing-button-primary">
              See how it works
              <span aria-hidden="true">↓</span>
            </a>
            <RouteLink
              href="/sign-in"
              onNavigate={onNavigate}
              className="landing-text-link"
            >
              Open your ledger <span aria-hidden="true">↗</span>
            </RouteLink>
          </div>
          <p className="landing-audience">
            For independent professionals, consultants, and growing practices.
          </p>
        </section>

        <section
          className="ledger-preview"
          aria-label="Illustrative Prospecting Ledger application preview"
        >
          <div className="preview-window-bar" aria-hidden="true">
            <span />
            <span />
            <span />
            <p>PROSPECTING LEDGER&nbsp; / &nbsp;PRIVATE WORKSPACE</p>
          </div>
          <div className="preview-app">
            <aside className="preview-sidebar" aria-hidden="true">
              <div className="preview-sidebar-brand">
                <BrandMark />
                <span>Prospect Ledger</span>
              </div>
              <p>WORKSPACE</p>
              <span className="preview-side-link is-active">Overview</span>
              <span className="preview-side-link">Add prospect</span>
              <span className="preview-side-link">Custom fields</span>
              <div className="preview-sidebar-bottom">Your private ledger</div>
            </aside>

            <div className="preview-content">
              <div className="preview-topline">
                <span>PRIVATE WORKSPACE</span>
                <span>Freelance practice</span>
              </div>
              <div className="preview-heading">
                <div>
                  <p className="landing-eyebrow">Prospect intelligence</p>
                  <h2>Your opportunity ledger</h2>
                </div>
                <span className="preview-add-button">+ New prospect</span>
              </div>
              <div className="preview-stats">
                <div>
                  <strong>24</strong>
                  <span>Saved prospects</span>
                </div>
                <div>
                  <strong>08</strong>
                  <span>To follow up</span>
                </div>
                <div>
                  <strong>03</strong>
                  <span>Responded</span>
                </div>
              </div>
              <div className="preview-table-wrap">
                <table className="preview-table">
                  <thead>
                    <tr>
                      <th scope="col">Prospect</th>
                      <th scope="col">Platform</th>
                      <th scope="col">Website</th>
                      <th scope="col">
                        <span className="preview-status-heading">
                          Independent outreach flags
                        </span>
                        <span className="preview-status-heading-mobile">
                          Outreach
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {previewRows.map((row) => (
                      <tr key={row.name}>
                        <td>
                          <strong>{row.name}</strong>
                          <span>{row.detail}</span>
                        </td>
                        <td>
                          {row.platform}
                        </td>
                        <td className="preview-website">{row.website}</td>
                        <td>
                          <div className="preview-status-list">
                            {row.statuses.length > 0 ? (
                              row.statuses.map((status) => (
                                <span className="preview-status is-set" key={status}>
                                  {status}
                                </span>
                              ))
                            ) : (
                              <span className="preview-status">Not approached</span>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="preview-caption">
                Independent outreach flags can be combined as the relationship develops.
              </p>
            </div>
          </div>
        </section>

        <section className="landing-section workflow-section" id="workflow">
          <div className="landing-section-heading">
            <p className="landing-eyebrow">A clear path from research to action</p>
            <h2>Prospecting, with a little more intention.</h2>
            <p>
              A simple, repeatable way to move from a promising name to a
              thoughtful follow-up.
            </p>
          </div>
          <div className="workflow-grid">
            {workflow.map((step) => (
              <article className="workflow-step" key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="research-section" id="research">
          <div className="research-intro">
            <p className="landing-eyebrow">Research your way</p>
            <h2>Good prospects can come from more than one place.</h2>
            <p>
              Search the open web, explore freelance marketplaces and business
              directories, take part in professional communities, or follow a
              referral. Bring the useful findings back to one organized ledger.
            </p>
          </div>
          <article className="google-research">
            <span className="research-index">ONE METHOD AMONG MANY</span>
            <h3>Use Google more deliberately.</h3>
            <p>
              Advanced Google search operators—sometimes called Google
              dorking—can help narrow publicly available results relevant to
              your work. Record what you find, keep its context, and decide on
              the next step from your ledger.
            </p>
            <p className="research-boundary">
              Prospecting Ledger organizes your research; it does not run
              searches or scrape websites for you.
            </p>
          </article>
          <div className="google-query-section">
            <div className="google-query-heading">
              <div>
                <span className="research-index">READY-TO-USE EXAMPLES</span>
                <h3>Start with a focused search.</h3>
              </div>
              <p>
                Open Google, refine the wording for your niche, and review
                public professional information thoughtfully.
              </p>
            </div>
            <div className="google-query-list">
              {googleQueries.map(({ title, query }) => {
                const copied = copiedQuery === title;

                return (
                  <article className="google-query" key={title}>
                    <div className="google-query-topline">
                      <h4>{title}</h4>
                      <button
                        type="button"
                        className="query-copy-button"
                        aria-label={`${copied ? 'Copied' : 'Copy'}: ${title}`}
                        onClick={() => copyQuery(title, query)}
                      >
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 16 16"
                          focusable="false"
                        >
                          {copied ? (
                            <path d="m3.5 8.2 2.8 2.7 6.2-6.1" />
                          ) : (
                            <>
                              <rect x="5.2" y="2.4" width="8" height="9.5" rx="1" />
                              <path d="M10.8 12.1v1.1c0 .6-.4 1-1 1H3.2c-.6 0-1-.4-1-1V5.4c0-.6.4-1 1-1h1.2" />
                            </>
                          )}
                        </svg>
                        <span>{copied ? 'Copied' : 'Copy query'}</span>
                      </button>
                    </div>
                    <code>{query}</code>
                  </article>
                );
              })}
            </div>
            <p className="google-query-note">
              These searches surface results Google can index; they are not
              exhaustive, and profiles or phrases may change. Replace
              “CREATOR FULL NAME” with the name you’re researching.
            </p>
            {copyError && (
              <p className="google-copy-error" role="status">
                {copyError}
              </p>
            )}
            <span className="visually-hidden" role="status">
              {copiedQuery ? `${copiedQuery} search query copied to clipboard.` : ''}
            </span>
          </div>
        </section>

        <section className="landing-close">
          <p className="landing-eyebrow">Make room for meaningful work</p>
          <h2>Give every promising lead a thoughtful next step.</h2>
          <p>
            Keep your research in view, your follow-up intentional, and your
            opportunities moving.
          </p>
          <RouteLink
            href="/sign-in"
            onNavigate={onNavigate}
            className="landing-button landing-button-primary"
          >
            Open your ledger <span aria-hidden="true">↗</span>
          </RouteLink>
        </section>
      </main>

      <footer className="landing-footer">
        <RouteLink
          href="/"
          onNavigate={onNavigate}
          className="landing-brand"
        >
          <BrandMark />
          <span>Prospecting Ledger</span>
        </RouteLink>
        <p>A private workspace for more considered prospecting.</p>
        <RouteLink
          href="/sign-in"
          onNavigate={onNavigate}
          className="landing-footer-link"
        >
          Sign in
        </RouteLink>
      </footer>
    </div>
  );
}
