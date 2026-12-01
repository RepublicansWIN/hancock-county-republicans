import { words } from '@/lib/wording';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';

export function ContactForm({ kind = 'contact', recipient }: { kind?: 'contact' | 'volunteer'; recipient?: string }) {
  const destination = recipient?.trim();

  if (!destination) {
    return <div className="form-success" role="status"><strong>{words("contact_form__online_messages_are_temporarily_unavailable","Online messages are temporarily unavailable.")}</strong><p>{words("contact_form__please_check_back_after_the_committee_contact_email_has_been_added","Please check back after the committee contact email has been added.")}</p></div>;
  }

  const subject = kind === 'volunteer'
    ? 'New Hancock County GOP volunteer submission'
    : 'New Hancock County GOP contact form submission';

  return (
    <form className="contact-form" action={`https://formsubmit.co/${destination}`} method="POST">
      <input type="hidden" name="_subject" value={subject} />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_next" value="https://hancockcountymainegop.org/thanks/" />
      <input className="form-honey" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <input type="hidden" name="form" value={kind === 'volunteer' ? 'Volunteer form' : 'Contact form'} />
      <FieldGroup>
        <div className="field-row">
          <Field><FieldLabel htmlFor={`${kind}-name`}>{words("contact_form__name","Name")}</FieldLabel><Input id={`${kind}-name`} name="name" required /></Field>
          <Field><FieldLabel htmlFor={`${kind}-email`}>{words("contact_form__email","Email")}</FieldLabel><Input id={`${kind}-email`} name="email" type="email" required /></Field>
        </div>
        {kind === 'volunteer' && <Field><FieldLabel htmlFor="interest">{words("contact_form__how_would_you_like_to_help","How would you like to help?")}</FieldLabel><Input id="interest" name="interest" placeholder={words("contact_form__events_candidate_support_outreach","Events, candidate support, outreach…")} /></Field>}
        <Field><FieldLabel htmlFor={`${kind}-message`}>{words("contact_form__message","Message")}</FieldLabel><Textarea id={`${kind}-message`} name="message" rows={6} required /></Field>
        <Button type="submit" className="form-button">{kind === 'volunteer' ? 'Raise my hand' : 'Send message'}</Button>
      </FieldGroup>
      <p className="form-note">{words("contact_form__your_message_will_be_emailed_directly_to_the_committee","Your message will be emailed directly to the committee.")}</p>
    </form>
  );
}
