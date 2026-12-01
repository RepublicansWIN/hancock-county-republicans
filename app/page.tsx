import { words } from '@/lib/wording';
import Link from 'next/link';
import { SiteFooter, SiteHeader } from '@/components/site-shell';
import { home } from '@/lib/content';
import maineWire from '@/content/maine-wire.json';
import { volunteer } from '@/lib/content';
import { site } from '@/lib/content';
import { publicAsset } from '@/lib/public-asset';
import { PayPalDonateButton } from '@/components/paypal-donate-button';

export default function Home() {
  const facebookPluginUrl = `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(site.facebook)}&tabs=timeline&width=380&height=460&small_header=true&adapt_container_width=true&hide_cover=true&show_facepile=false`;

  return (
    <main>
      <SiteHeader />

      {site.facebookFeedEnabled && site.facebook && <section className="facebook-feature">
        <div className="facebook-feature-copy">
          <p className="eyebrow">{words("home__from_the_committee","From the committee")}</p>
          <h1>{words("home__latest_from","Latest from")}<br /><em>{words("home__hancock_county","Hancock County.")}</em></h1>
          <p>{words("home__news_meeting_reminders_and_updates_from_our_facebook_page","News, meeting reminders, and updates from our Facebook page.")}</p>
          <div className="facebook-actions"><a className="button" href={site.facebook} target="_blank" rel="noopener noreferrer">{words("home__follow_on_facebook","Follow on Facebook")}</a>{site.donateEnabled && <a className="text-link" href={site.donateUrl || '/contact'}>{words("home__support_our_work","Support our work ")}<span aria-hidden="true">→</span></a>}</div>
        </div>
        <div className="social-window">
          <div className="social-window-bar">
            <span className="facebook-icon" aria-hidden="true">{words("home__f","f")}</span>
            <div><strong>{words("home__hancock_county_republicans","Hancock County Republicans")}</strong><small>{words("home__live_facebook_updates","Live Facebook updates")}</small></div>
            <span className="live-indicator"><i />{words("home__live"," Live")}</span>
          </div>
          <div className="facebook-embed-wrap">
            <iframe title={words("home__latest_posts_from_hancock_county_republicans_on_facebook","Latest posts from Hancock County Republicans on Facebook")} src={facebookPluginUrl} width="380" height="460" loading="eager" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" />
          </div>
          <a className="social-window-footer" href={site.facebook} target="_blank" rel="noopener noreferrer">{words("home__view_all_updates_on_facebook","View all updates on Facebook ")}<span aria-hidden="true">↗</span></a>
        </div>
      </section>}

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{home.eyebrow}</p>
          <h1>{home.headline}<br /><em>{home.headlineAccent}</em></h1>
          <p className="hero-lede">{home.introduction}</p>
          <div className="hero-actions"><Link className="button" href="/volunteer">{words("home__get_involved","Get involved")}</Link><Link className="text-link" href="/events">{words("home__upcoming_events","Upcoming events ")}<span aria-hidden="true">→</span></Link></div>
        </div>
        <div className="hero-art" aria-label={words("home__hancock_county_coastal_landscape","Hancock County coastal landscape")}>
          {home.heroImage ? <><img className="hero-image" src={publicAsset(home.heroImage)} alt={words("home__hancock_county_maine","Hancock County, Maine")} /><p className="photo-caption">{words("home__hancock_county_downeast_maine","Hancock County · Downeast Maine")}</p></> : <div className="county-panel"><span>{words("home__maine_s_hancock_county_gop","Maine’s Hancock County GOP")}</span><strong>{words("home__local_meetings_candidates_and_volunteer_opportunities","Local meetings, candidates, and volunteer opportunities.")}</strong><p>{words("home__serving_communities_throughout_hancock_county_maine","Serving communities throughout Hancock County, Maine.")}</p></div>}
        </div>
      </section>

      <section className="quick-links" aria-label={words("home__ways_to_participate","Ways to participate")}>
        <Link href="/candidates"><strong>{words("home__meet_the_candidates","Meet the candidates")}</strong><small>{words("home__local_and_state_races","Local and state races")}</small></Link>
        <Link href="/events"><strong>{words("home__meetings_events","Meetings & events")}</strong><small>{words("home__what_s_happening_in_hancock_county","What’s happening in Hancock County")}</small></Link>
        <Link href="/volunteer"><strong>{words("home__volunteer","Volunteer")}</strong><small>{words("home__find_a_practical_way_to_help","Find a practical way to help")}</small></Link>
      </section>

      {site.donateEnabled && site.paypalHostedButtonId && <section className="donate-section" id="donate">
        <div>
          <p className="eyebrow">{words("home__support_the_committee","Support the committee")}</p>
          <h2>{words("home__help_elect_republicans_in_hancock_county","Help elect Republicans in Hancock County.")}</h2>
          <p>{words("home__your_contribution_helps_with_local_organizing_events_voter_outreach_and_can","Your contribution helps with local organizing, events, voter outreach, and candidate support throughout the county.")}</p>
        </div>
        <div className="donate-panel">
          <strong>{words("home__contribute_securely_through_paypal","Contribute securely through PayPal")}</strong>
          <p>{words("home__choose_your_amount_and_payment_method_on_paypal_s_secure_donation_page","Choose your amount and payment method on PayPal’s secure donation page.")}</p>
          <PayPalDonateButton hostedButtonId={site.paypalHostedButtonId} fallbackUrl={site.donateUrl} />
        </div>
      </section>}

      <section className="intro-band">
        <div><p className="eyebrow">{home.missionEyebrow}</p><h2>{home.missionHeadline}</h2></div>
        <p>{home.missionText}</p>
      </section>

      <section className="home-volunteer">
        <div className="home-volunteer-heading"><p className="eyebrow">{volunteer.eyebrow}</p><h2>{volunteer.headline}</h2><p>{volunteer.introduction}</p><Link className="button" href="/volunteer">{words("home__volunteer_with_us","Volunteer with us")}</Link></div>
        <div className="home-opportunities">{volunteer.opportunities.map((item, index) => <article key={item.title}><span>0{index + 1}</span><div><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div>
      </section>

      <section className="news-section">
        <div className="news-heading"><p className="eyebrow">{words("home__maine_news","Maine news")}</p><h2>{words("home__latest_from_the_maine_wire","Latest from The Maine Wire")}</h2><p>{words("home__a_recent_maine_headline_from_the_maine_wire","A recent Maine headline from The Maine Wire.")}</p></div>
        <article className={`news-card ${maineWire.image ? '' : 'news-card-no-image'}`}>
          {maineWire.image && <img src={maineWire.image} alt="" />}
          <div><p className="news-source">{maineWire.source}{maineWire.published ? ` · ${new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'America/New_York' }).format(new Date(maineWire.published))}` : ''}</p><h3>{maineWire.title}</h3><p>{maineWire.excerpt}</p><a className="text-link" href={maineWire.url} target="_blank" rel="noopener noreferrer">{words("home__read_at_the_maine_wire","Read at The Maine Wire ")}<span aria-hidden="true">→</span></a></div>
        </article>
      </section>
      <SiteFooter />
    </main>
  );
}
