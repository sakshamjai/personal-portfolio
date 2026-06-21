import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, XCircle, Loader } from 'lucide-react';
import { sendEmail } from '@utils/emailjs';
import { fadeUp } from '@constants/animations';

const STATUS = { IDLE: 'idle', SENDING: 'sending', SUCCESS: 'success', ERROR: 'error' };

// ── Form field ────────────────────────────────────────────────
const Field = ({ id, label, error, children }) => (
  <div className="space-y-1.5">
    <label htmlFor={id} className="block text-sm font-medium text-text-secondary">
      {label}
    </label>
    {children}
    <AnimatePresence>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          className="text-red-400 text-xs"
          role="alert"
        >
          {error}
        </motion.p>
      )}
    </AnimatePresence>
  </div>
);

const inputClass =
  'w-full bg-bg-secondary border border-border-dark rounded-xl px-4 py-3 text-sm text-text-primary placeholder-text-muted outline-none transition-all duration-200 focus:border-accent-blue/60 focus:ring-1 focus:ring-accent-blue/20 hover:border-border-hover';

// ── ContactForm ───────────────────────────────────────────────
const ContactForm = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(STATUS.IDLE);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required.';
    if (!form.email.trim()) {
      e.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Please enter a valid email.';
    }
    if (!form.message.trim()) {
      e.message = 'Message is required.';
    } else if (form.message.trim().length < 20) {
      e.message = 'Message must be at least 20 characters.';
    }
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setStatus(STATUS.SENDING);
    try {
      await sendEmail(form);
      setStatus(STATUS.SUCCESS);
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus(STATUS.ERROR);
    }
  };

  if (status === STATUS.SUCCESS) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center text-center py-12 px-8
                   rounded-2xl border border-emerald-500/25 bg-emerald-500/5 h-full"
      >
        <CheckCircle size={40} className="text-emerald-400 mb-4" aria-hidden="true" />
        <h3 className="text-text-primary font-semibold text-lg mb-2">Message Sent!</h3>
        <p className="text-text-muted text-sm mb-6">
          Thanks for reaching out. I'll get back to you within 24 hours.
        </p>
        <button
          onClick={() => setStatus(STATUS.IDLE)}
          className="btn-outline text-sm px-4 py-2"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <motion.form
      variants={fadeUp}
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5"
      aria-label="Contact form"
    >
      {/* Name */}
      <Field id="contact-name" label="Your Name" error={errors.name}>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="John Doe"
          value={form.name}
          onChange={handleChange}
          className={`${inputClass} ${errors.name ? 'border-red-500/50' : ''}`}
        />
      </Field>

      {/* Email */}
      <Field id="contact-email" label="Email Address" error={errors.email}>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="john@company.com"
          value={form.email}
          onChange={handleChange}
          className={`${inputClass} ${errors.email ? 'border-red-500/50' : ''}`}
        />
      </Field>

      {/* Message */}
      <Field id="contact-message" label="Message" error={errors.message}>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder="Tell me about your project, role, or opportunity..."
          value={form.message}
          onChange={handleChange}
          className={`${inputClass} resize-none ${errors.message ? 'border-red-500/50' : ''}`}
        />
      </Field>

      {/* Error banner */}
      <AnimatePresence>
        {status === STATUS.ERROR && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2.5 p-3 rounded-xl bg-red-500/8 border border-red-500/20 text-red-400 text-sm"
            role="alert"
          >
            <XCircle size={16} aria-hidden="true" />
            Something went wrong. Please try again or email me directly.
          </motion.div>
        )}
      </AnimatePresence>

      {/* Submit */}
      <motion.button
        type="submit"
        disabled={status === STATUS.SENDING}
        whileHover={status !== STATUS.SENDING ? { y: -2 } : {}}
        whileTap={status !== STATUS.SENDING ? { scale: 0.97 } : {}}
        className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
        id="contact-submit-btn"
      >
        {status === STATUS.SENDING ? (
          <>
            <Loader size={16} className="animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            <Send size={16} aria-hidden="true" />
            Send Message
          </>
        )}
      </motion.button>
    </motion.form>
  );
};

export default ContactForm;
