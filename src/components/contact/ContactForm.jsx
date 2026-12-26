import { CircleAlert, CircleCheck, LoaderCircle, RotateCcw, Send } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { profile } from '../../data/profile.js';
import { sendMessage } from '../../lib/contact.js';
import { FIELDS, LIMITS, validateField, validateForm } from '../../lib/validation.js';
import Button from '../ui/Button.jsx';
import FormField from '../ui/FormField.jsx';

const EMPTY = { name: '', email: '', subject: '', message: '', botcheck: '' };
const COOLDOWN_MS = 10_000;

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [serverError, setServerError] = useState('');
  const [sentTo, setSentTo] = useState('');
  const cooldownUntil = useRef(0);
  const successRef = useRef(null);

  useEffect(() => {
    if (status === 'success') successRef.current?.focus();
  }, [status]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (touched[name]) setErrors((e) => ({ ...e, [name]: validateField(name, value) }));
    if (status === 'error') setStatus('idle');
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors((e) => ({ ...e, [name]: validateField(name, value) }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'submitting' || Date.now() < cooldownUntil.current) return;

    const nextErrors = validateForm(values);
    setErrors(nextErrors);
    setTouched(Object.fromEntries(FIELDS.map((f) => [f, true])));
    const firstInvalid = FIELDS.find((f) => nextErrors[f]);
    if (firstInvalid) {
      document.getElementById(`field-${firstInvalid}`)?.focus();
      return;
    }

    setStatus('submitting');
    setServerError('');
    try {
      // Honeypot: real people never see or fill `botcheck`, so skip sending but act normally.
      if (!values.botcheck) {
        await sendMessage({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        });
      }
      setSentTo(values.name.trim().split(/\s+/)[0]);
      setValues(EMPTY);
      setTouched({});
      setErrors({});
      setStatus('success');
      cooldownUntil.current = Date.now() + COOLDOWN_MS;
    } catch (error) {
      setServerError(error.message);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        className="flex min-h-[28rem] animate-fade-in flex-col items-center justify-center text-center"
      >
        <span className="grid size-16 place-items-center rounded-full bg-success/15 text-success ring-1 ring-success/30">
          <CircleCheck aria-hidden="true" className="size-8" />
        </span>
        <h3
          ref={successRef}
          tabIndex={-1}
          className="mt-6 font-display text-2xl font-semibold text-text outline-none"
        >
          Thanks, {sentTo}! Your message is on its way.
        </h3>
        <p className="mt-3 max-w-sm text-muted">
          I&apos;ll get back to you soon — {profile.responseTime.toLowerCase()}.
        </p>
        <Button
          variant="secondary"
          icon={RotateCcw}
          iconPosition="left"
          className="mt-8"
          onClick={() => setStatus('idle')}
        >
          Send another message
        </Button>
      </div>
    );
  }

  const submitting = status === 'submitting';
  const fieldProps = (name) => ({
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    error: touched[name] ? errors[name] : '',
    disabled: submitting,
    required: true,
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-busy={submitting}
      aria-label="Contact form"
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          label="Name"
          autoComplete="name"
          placeholder="Jane Doe"
          maxLength={LIMITS.name.max}
          {...fieldProps('name')}
        />
        <FormField
          label="Email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="jane@company.com"
          {...fieldProps('email')}
        />
      </div>
      <FormField
        label="Subject"
        placeholder="Project enquiry, job opportunity…"
        maxLength={LIMITS.subject.max}
        {...fieldProps('subject')}
      />
      <FormField
        as="textarea"
        label="Message"
        rows={6}
        placeholder="Tell me a little about your project, timeline and goals…"
        maxLength={LIMITS.message.max}
        hint={`${values.message.length} / ${LIMITS.message.max}`}
        {...fieldProps('message')}
      />

      {/* Honeypot field — hidden from people and assistive tech, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="field-botcheck">Leave this field empty</label>
        <input
          id="field-botcheck"
          type="text"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          value={values.botcheck}
          onChange={handleChange}
        />
      </div>

      {status === 'error' && (
        <div
          role="alert"
          className="flex gap-3 rounded-xl border border-danger/30 bg-danger/10 p-4 text-sm"
        >
          <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-danger" />
          <div>
            <p className="font-medium text-text">
              Your message couldn&apos;t be sent. {serverError}
            </p>
            <p className="mt-1 text-muted">
              You can also email me directly at{' '}
              <a
                href={`mailto:${profile.email}`}
                className="font-medium text-accent-text underline-offset-2 hover:underline"
              >
                {profile.email}
              </a>
              .
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">I&apos;ll only use your details to reply to you.</p>
        <Button
          type="submit"
          size="lg"
          disabled={submitting}
          icon={submitting ? LoaderCircle : Send}
          iconClassName={
            submitting ? 'animate-spin' : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
          }
          className="w-full sm:w-auto"
        >
          {submitting ? 'Sending…' : 'Send Message'}
        </Button>
      </div>
    </form>
  );
}
