import { words } from '@/lib/wording';
import { ContactForm } from '@/components/contact-form';
import { PageHeader, SiteFooter, SiteHeader } from '@/components/site-shell';
import { contact } from '@/lib/content';
import { site } from '@/lib/content';

export default function ContactPage() {
  return <main><SiteHeader /><PageHeader eyebrow={contact.eyebrow} title={contact.headline} intro={contact.introduction} />
    <section className="contact-section"><div className="contact-details"><p className="eyebrow">{words("contact__committee_information","Committee information")}</p><h2>{words("contact__reach_the_committee","Reach the committee")}</h2><dl>{site.email && <div><dt>{words("contact__email","Email")}</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>}{site.phone && <div><dt>{words("contact__phone","Phone")}</dt><dd>{site.phone}</dd></div>}{site.mailingAddress && <div><dt>{words("contact__mail","Mail")}</dt><dd>{site.mailingAddress}</dd></div>}{site.facebook && <div><dt>{words("contact__social","Social")}</dt><dd><a href={site.facebook}>{words("contact__facebook","Facebook")}</a></dd></div>}</dl><p className="response-note">{contact.responseNote}</p></div><div className="form-panel"><p className="eyebrow">{words("contact__send_a_message","Send a message")}</p><h2>{words("contact__how_can_we_help","How can we help?")}</h2><ContactForm recipient={site.email} /></div></section><SiteFooter /></main>;
}
