import { useState } from 'react';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import Reveal from './Reveal.jsx';
import { profile } from '../data.js';

const API_URL = import.meta.env.VITE_API_URL || '';
const EMPTY_FIELDS = { name: '', email: '', message: '' };

export default function Contact() {
  const [fields, setFields] = useState(EMPTY_FIELDS);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed

  const update = (key) => (event) => setFields({ ...fields, [key]: event.target.value });

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('sending');
    setErrors({});

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      const result = await response.json();

      if (response.ok) {
        setFields(EMPTY_FIELDS);
        setStatus('sent');
      } else if (result.errors) {
        setErrors(result.errors);
        setStatus('idle');
      } else {
        setStatus('failed');
      }
    } catch {
      setStatus('failed');
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container contact">
        <Reveal className="contact__info">
          <h2>Contact</h2>
          <p>
            I'm looking for a software internship or junior role. Send a message and I'll reply by email.
          </p>
          <ul className="contact__links">
            <li>
              <a href={`mailto:${profile.email}`}>
                <FiMail aria-hidden="true" /> {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <FiGithub aria-hidden="true" /> GitHub
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <FiLinkedin aria-hidden="true" /> LinkedIn
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <form className="form" onSubmit={handleSubmit} noValidate>
            <label className="field">
              <span>Your name</span>
              <input
                value={fields.name}
                onChange={update('name')}
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && <small className="field__error">{errors.name}</small>}
            </label>

            <label className="field">
              <span>Your email</span>
              <input
                type="email"
                value={fields.email}
                onChange={update('email')}
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email && <small className="field__error">{errors.email}</small>}
            </label>

            <label className="field">
              <span>Message</span>
              <textarea
                rows="5"
                value={fields.message}
                onChange={update('message')}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && <small className="field__error">{errors.message}</small>}
            </label>

            <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send message'}
            </button>

            <p className="form__status" role="status">
              {status === 'sent' && 'Message sent. I will reply to the email you gave.'}
              {status === 'failed' && (
                <>
                  The message did not go through. Email me at{' '}
                  <a href={`mailto:${profile.email}`}>{profile.email}</a> instead.
                </>
              )}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
