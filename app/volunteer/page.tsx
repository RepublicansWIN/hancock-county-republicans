import { words } from '@/lib/wording';
import { ContactForm } from '@/components/contact-form';
import { PageHeader, SiteFooter, SiteHeader } from '@/components/site-shell';
import { volunteer } from '@/lib/content';
import { site } from '@/lib/content';

export default function VolunteerPage() {
  return <main><SiteHeader /><PageHeader eyebrow={volunteer.eyebrow} title={volunteer.headline} intro={volunteer.introduction} />
    <section className="volunteer-section"><div className="opportunity-list">{volunteer.opportunities.map((item, index) => <article key={item.title}><span>0{index + 1}</span><div><h2>{item.title}</h2><p>{item.description}</p></div></article>)}</div><div className="form-panel"><p className="eyebrow">{words("volunteer__raise_your_hand","Raise your hand")}</p><h2>{words("volunteer__tell_us_how_you_d_like_to_help","Tell us how you’d like to help.")}</h2><ContactForm kind="volunteer" recipient={site.email} /></div></section><SiteFooter /></main>;
}
