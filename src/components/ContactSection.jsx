import { useState } from 'react';
import contactBg from '../images/Contactbackground.png';
import mapImg from '../images/Maps.png';
import styles from './ContactSection.module.css';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setStatus('');
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('Please fill all fields.');
      return;
    }
    setSending(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus(data?.error || 'Failed to send.');
      } else {
        setStatus('Message sent successfully.');
        setName('');
        setEmail('');
        setMessage('');
      }
    } catch {
      setStatus('Failed to send.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      className={styles.section}
      style={{ backgroundImage: `linear-gradient(0deg, rgba(10,10,10,0.9), rgba(10,10,10,0.9)), url(${contactBg})` }}
    >
      <div className={styles.label}>Contact</div>
      <div className={styles.title}>Get in Touch</div>
      <div className={styles.grid}>
        <form className={styles.panel} onSubmit={submit}>
          <div className={styles.field}>
            <label>Name</label>
            <input className={styles.input} placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className={styles.field}>
            <label>Email</label>
            <input className={styles.input} placeholder="john@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className={styles.field}>
            <label>Message</label>
            <textarea className={styles.textarea} placeholder="Your message" value={message} onChange={(e) => setMessage(e.target.value)} />
          </div>
          <button className={styles.submit} disabled={sending}>{sending ? 'Sending...' : 'Send Message'}</button>
          {status && <div style={{ marginTop: '0.5rem' }}>{status}</div>}
        </form>
        <div className={styles.map} style={{ backgroundImage: `url(${mapImg})` }} />
      </div>
    </section>
  );
}
