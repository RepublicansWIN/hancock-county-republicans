import { words } from '@/lib/wording';
import Link from 'next/link';
import { site } from '@/lib/content';

export function SiteHeader() {
  return (
    <>
      <div className="county-bar">{words("site_shell__hancock_county_maine","Hancock County, Maine")}</div>
      <header className="site-header">
        <Link className="brand" href="/" aria-label={`${site.shortName} home`}>
          <span className="brand-mark" aria-hidden="true">{words("site_shell__hc","HC")}</span>
          <span><strong>{words("site_shell__hancock_county","Hancock County")}</strong><small>{words("site_shell__republican_committee","Republican Committee")}</small></span>
        </Link>
        <nav aria-label={words("site_shell__main_navigation","Main navigation")}>
          <Link href="/">{words("site_shell__home","Home")}</Link>
          <Link href="/candidates">{words("site_shell__candidates","Candidates")}</Link>
          <Link href="/about">{words("site_shell__about","About")}</Link>
          <details className="nav-dropdown">
            <summary>{words("site_shell__get_involved","Get involved ")}<span aria-hidden="true">⌄</span></summary>
            <div className="nav-dropdown-menu">
              <Link href="/gallery">{words("site_shell__gallery","Gallery")}</Link>
              <Link href="/events">{words("site_shell__events","Events")}</Link>
              <Link href="/volunteer">{words("site_shell__volunteer","Volunteer")}</Link>
            </div>
          </details>
        </nav>
        {site.donateEnabled ? <a className="button button-small" href={site.donateUrl || '/contact'}>{words("site_shell__donate","Donate")}</a> : <Link className="button button-small" href="/contact">{words("site_shell__contact","Contact")}</Link>}
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer>
      <div className="footer-brand"><span className="brand-mark">{words("site_shell__hc","HC")}</span><strong>{site.shortName}</strong></div>
      <p>{[site.email, site.location].filter(Boolean).join(' • ')}</p>
      <div className="footer-links"><Link href="/contact">{words("site_shell__contact","Contact")}</Link>{site.facebook && <a href={site.facebook} target="_blank" rel="noopener noreferrer">{words("site_shell__facebook","Facebook")}</a>}{site.donateEnabled && <a href={site.donateUrl || '/contact'}>{words("site_shell__donate","Donate")}</a>}</div>
      {site.disclaimer && <p className="disclaimer">{site.disclaimer}</p>}
    </footer>
  );
}

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return <section className="page-hero"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{intro}</p></section>;
}
