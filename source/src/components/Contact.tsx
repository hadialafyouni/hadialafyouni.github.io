import { FormEvent, useState } from 'react';
import Heading from './Heading';
import { email, github, linkedin, phone } from '../data';

export default function Contact() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setState('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: '7144ddce-6aae-4ddc-ac8b-301750351439', subject: `Portfolio message from ${fields.name}`, ...fields }),
      });
      if (!(await res.json()).success) throw new Error();
      form.reset();
      setState('sent');
    } catch {
      setState('error');
    }
  }

  return (
    <section id="contact">
      <div className="wrap contact">
        <div>
          <Heading lines={['Let’s talk']} />
          <p className="soft">I can start immediately, and I hold a UAE Golden Visa and driving licence.</p>
          <ul>
            <li><a className="link" href={`mailto:${email}`}>{email}</a></li>
            <li><a className="link" href={`tel:${phone.replace(/ /g, '')}`}>{phone}</a></li>
            <li><a className="link" href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a className="link" href={github} target="_blank" rel="noreferrer">GitHub</a></li>
          </ul>
        </div>
        <form onSubmit={send}>
          <label>Your name<input name="name" required minLength={2} autoComplete="name" /></label>
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          <label>Message<textarea name="message" required minLength={10} rows={3} /></label>
          <button className="btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending message' : 'Send message'}</button>
          <p role="status">
            {state === 'sent' && 'Message sent. I will reply by email.'}
            {state === 'error' && `The message did not send. Please email ${email}.`}
          </p>
        </form>
      </div>
    </section>
  );
}
