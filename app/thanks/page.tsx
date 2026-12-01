import { words } from '@/lib/wording';
import Link from 'next/link';
import { PageHeader, SiteFooter, SiteHeader } from '@/components/site-shell';

export default function ThanksPage() {
  return <main>
    <SiteHeader />
    <PageHeader eyebrow={words("thanks__message_sent","Message sent")} title={words("thanks__thank_you","Thank you.")} intro={words("thanks__your_message_has_been_sent_to_the_hancock_county_republican_committee","Your message has been sent to the Hancock County Republican Committee.")} />
    <section className="split-section">
      <div><p className="eyebrow">{words("thanks__what_happens_next","What happens next")}</p><h2>{words("thanks__we_ll_be_in_touch","We’ll be in touch.")}</h2></div>
      <p>{words("thanks__someone_from_the_committee_will_review_your_message_and_respond_when_approp","Someone from the committee will review your message and respond when appropriate. ")}<Link className="text-link" href="/">{words("thanks__return_home","Return home →")}</Link></p>
    </section>
    <SiteFooter />
  </main>;
}
