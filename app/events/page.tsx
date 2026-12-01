import { words } from '@/lib/wording';
import { PageHeader, SiteFooter, SiteHeader } from '@/components/site-shell';
import { events } from '@/lib/content';

type CommitteeEvent = {
  title: string;
  date: string;
  time?: string;
  location?: string;
  description?: string;
  link?: string;
  featured?: boolean;
  active?: boolean;
};

export default function EventsPage() {
  const active: CommitteeEvent[] = events.filter(event => event.active);
  return <main><SiteHeader /><PageHeader eyebrow={words("events__events","Events")} title={words("events__meetings_and_events_in_hancock_county","Meetings and events in Hancock County.")} intro={words("events__committee_meetings_community_gatherings_candidate_events_and_volunteer_oppo","Committee meetings, community gatherings, candidate events, and volunteer opportunities.")} />
    <section className="event-section">{active.length === 0 ? <div className="public-empty"><h2>{words("events__no_events_are_posted_yet","No events are posted yet.")}</h2><p>{words("events__please_check_back_for_upcoming_committee_meetings_and_community_events","Please check back for upcoming committee meetings and community events.")}</p></div> : <div className="event-list">{active.map((event, index) => <article key={`${event.title}-${index}`} className={event.featured ? 'featured-event' : ''}><div className="event-date"><span>{event.date}</span><small>{event.time}</small></div><div><p className="event-location">{event.location}</p><h2>{event.title}</h2><p>{event.description}</p>{event.link && <a className="text-link" href={event.link}>{words("events__event_details","Event details →")}</a>}</div></article>)}</div>}</section><SiteFooter /></main>;
}
