import React, { useState } from 'react';
import { Mail, MessageSquare, Send, MapPin, Github, Linkedin, Twitter, Check } from 'lucide-react';
import Toast from './Toast';
import { retroSound } from '../utils/soundEffects';

export default function Contact({ personalInfo }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    botcheck: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;
    if (formData.botcheck) return;

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      retroSound.playWindowClose();
      setToast({
        variant: 'error',
        message: 'FORM NOT CONFIGURED YET. PLEASE EMAIL ME DIRECTLY AT ' + personalInfo.email.toUpperCase()
      });
      return;
    }

    retroSound.playClick();
    setIsSubmitting(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`,
          message: formData.message.trim(),
          from_name: 'Tahaa Mushtaq Portfolio',
          botcheck: ''
        })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        retroSound.playWindowMaximize();
        setToast({
          variant: 'success',
          message: `THANKS ${formData.name.trim().toUpperCase()}! YOUR MESSAGE HAS BEEN SENT.`
        });
        setFormData({ name: '', email: '', subject: '', message: '', botcheck: false });
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch (err) {
      retroSound.playWindowClose();
      setToast({
        variant: 'error',
        message: `COULD NOT SEND MESSAGE. PLEASE TRY AGAIN OR EMAIL ${personalInfo.email.toUpperCase()}.`
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = () => {
    retroSound.playClick();
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <MessageSquare size={14} />
            <span>06. TRANSMIT MESSAGE</span>
          </div>
          <h2 className="section-title">
            GET IN <span className="gradient-text">TOUCH</span>
          </h2>
          <p className="section-subtitle">
            Interested in discussing a role, research collaboration, graduate program, or project? Drop a message below!
          </p>
        </div>

        <div className="contact-grid">
          {/* Contact Details Card */}
          <div className="retro-window contact-info-window">
            <div className="retro-window-header">
              <div className="retro-window-dots">
                <span className="retro-dot dot-red"></span>
                <span className="retro-dot dot-yellow"></span>
                <span className="retro-dot dot-green"></span>
              </div>
              <span className="retro-window-title">CONTACT_INFO.SYS</span>
            </div>

            <div className="contact-window-body">
              <h3 className="contact-card-title">DIRECT CHANNELS</h3>
              <p className="contact-card-desc">
                Open to full-time roles in AI, data analytics, and technology, as well as research collaborations, graduate study inquiries, and advisory discussions.
              </p>

              <div className="info-list">
                <div className="info-item">
                  <div className="info-icon-box"><Mail size={18} /></div>
                  <div className="info-content">
                    <div className="info-label">DIRECT EMAIL</div>
                    <div className="info-value-row">
                      <a href={`mailto:${personalInfo.email}`} className="info-value info-email">{personalInfo.email}</a>
                      <button type="button" onClick={handleCopyEmail} className="retro-btn retro-btn-peach copy-btn" title="Copy email">
                        {copiedEmail ? <Check size={14} /> : 'COPY'}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon-box"><MapPin size={18} /></div>
                  <div className="info-content">
                    <div className="info-label">PRIMARY LOCATION</div>
                    <div className="info-value">{personalInfo.location}</div>
                  </div>
                </div>
              </div>

              {/* Social Links Bar */}
              <div className="contact-socials">
                <span className="socials-title">CONNECT CHANNELS</span>
                <div className="social-links-grid">
                  {personalInfo.github && (
                    <a href={personalInfo.github} target="_blank" rel="noreferrer" className="retro-social-card">
                      <Github size={16} />
                      <span>GITHUB</span>
                    </a>
                  )}
                  {personalInfo.linkedin && (
                    <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="retro-social-card">
                      <Linkedin size={16} />
                      <span>LINKEDIN</span>
                    </a>
                  )}
                  {personalInfo.twitter && personalInfo.twitter !== '#' && (
                    <a href={personalInfo.twitter} target="_blank" rel="noreferrer" className="retro-social-card">
                      <Twitter size={16} />
                      <span>TWITTER</span>
                    </a>
                  )}
                  {personalInfo.email && (
                    <a href={`mailto:${personalInfo.email}`} className="retro-social-card">
                      <Mail size={16} />
                      <span>EMAIL</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="retro-window contact-form-window">
            <div className="retro-window-header">
              <div className="retro-window-dots">
                <span className="retro-dot dot-red"></span>
                <span className="retro-dot dot-yellow"></span>
                <span className="retro-dot dot-green"></span>
              </div>
              <span className="retro-window-title">SEND_MESSAGE.EXE</span>
            </div>

            <div className="contact-window-body">
              <h3 className="contact-card-title">COMPOSE MESSAGE</h3>

              <form onSubmit={handleSubmit} className="contact-form">
                {/* Spam honeypot (hidden from real users) */}
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={formData.botcheck}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ display: 'none' }}
                />

                <div className="form-row grid-2">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">YOUR NAME *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="e.g. Sarah Connor"
                      value={formData.name}
                      onChange={handleChange}
                      className="retro-input"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">EMAIL ADDRESS *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder="e.g. sarah@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="retro-input"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject" className="form-label">SUBJECT</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    placeholder="e.g. Role Opportunity / Research Collaboration / Inquiry"
                    value={formData.subject}
                    onChange={handleChange}
                    className="retro-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">MESSAGE *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell me about the role, research opportunity, or inquiry..."
                    value={formData.message}
                    onChange={handleChange}
                    className="retro-input form-textarea"
                  ></textarea>
                </div>

                <button type="submit" className="retro-btn retro-btn-yellow w-full" disabled={isSubmitting}>
                  <span>{isSubmitting ? 'TRANSMITTING...' : 'TRANSMIT MESSAGE'}</span>
                  <Send size={16} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {toast && (
        <Toast
          message={toast.message}
          variant={toast.variant}
          onClose={() => setToast(null)}
        />
      )}

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.3fr;
          gap: 2rem;
        }

        .contact-info-window, .contact-form-window {
          display: flex;
          flex-direction: column;
        }

        .contact-window-body {
          padding: 2rem;
        }

        .contact-card-title {
          font-size: 1.35rem;
          font-weight: 800;
          margin-bottom: 0.75rem;
          text-transform: uppercase;
        }

        .contact-card-desc {
          font-size: 0.98rem;
          color: var(--text-secondary);
          margin-bottom: 2rem;
          line-height: 1.6;
        }

        .info-list {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          margin-bottom: 2rem;
        }

        .info-item {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
        }

        .info-icon-box {
          width: 40px;
          height: 40px;
          border-radius: 0px;
          background: var(--accent-yellow);
          border: var(--border-width) solid var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
          color: #171717;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .info-content {
          flex: 1;
          min-width: 0;
        }

        .info-label {
          font-family: var(--font-pixel);
          font-size: 0.58rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.03em;
          margin-bottom: 0.2rem;
        }

        .info-value-row {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.5rem 0.65rem;
        }

        .info-value {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.4;
        }

        .info-email {
          overflow-wrap: anywhere;
          word-break: break-word;
        }

        .copy-btn {
          padding: 0.25rem 0.6rem;
          font-size: 0.54rem;
          border-radius: 0px;
          font-family: var(--font-pixel);
          flex-shrink: 0;
        }

        .contact-socials {
          padding-top: 1.25rem;
          border-top: 2px dashed var(--border-color);
        }

        .socials-title {
          font-family: var(--font-pixel);
          font-size: 0.6rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          margin-bottom: 0.85rem;
          display: block;
        }

        .social-links-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 0.65rem;
        }

        .retro-social-card {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          padding: 0.6rem 0.5rem;
          min-width: 0;
          border-radius: 0px;
          background: var(--bg-card-secondary);
          border: 2px solid var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
          font-family: var(--font-pixel);
          font-size: 0.56rem;
          font-weight: 700;
          color: var(--text-primary);
          transition: all var(--transition-fast);
        }

        .retro-social-card svg {
          flex-shrink: 0;
        }

        .retro-social-card:hover {
          background: var(--accent-cyan);
          color: #171717;
          transform: translate(-1px, -1px);
          box-shadow: 3px 3px 0px var(--border-color);
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .form-label {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .form-textarea {
          resize: vertical;
        }

        .w-full {
          width: 100%;
        }

        @media (max-width: 992px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .contact-window-body {
            padding: 1.25rem;
          }
          .contact-card-desc {
            margin-bottom: 1.5rem;
          }
          .info-list {
            margin-bottom: 1.5rem;
          }
          .info-value {
            font-size: 0.88rem;
          }
          .social-links-grid {
            grid-template-columns: 1fr;
          }
          .retro-social-card {
            padding: 0.65rem 0.75rem;
            font-size: 0.6rem;
          }
        }
      `}</style>
    </section>
  );
}
