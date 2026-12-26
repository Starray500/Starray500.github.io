import { Check, Clock, Copy, Mail, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { profile } from '../../data/profile.js';
import ContactForm from '../contact/ContactForm.jsx';
import AvailabilityBadge from '../ui/AvailabilityBadge.jsx';
import Card from '../ui/Card.jsx';
import Reveal from '../ui/Reveal.jsx';
import Section from '../ui/Section.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';

function ContactRow({ icon: Icon, label, children }) {
  return (
    <li className="flex items-center gap-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-border bg-surface text-accent-text">
        <Icon aria-hidden="true" className="size-5" />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-medium tracking-wide text-muted uppercase">{label}</p>
        <div className="mt-0.5 font-medium break-words text-text">{children}</div>
      </div>
    </li>
  );
}

function CopyEmailButton({ email }) {
  const [state, setState] = useState('idle'); // idle | copied | failed

  useEffect(() => {
    if (state === 'idle') return undefined;
    const timer = setTimeout(() => setState('idle'), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState('copied');
    } catch {
      setState('failed');
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy email address"
        title="Copy email address"
        className="ml-auto inline-flex size-10 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-text"
      >
        {state === 'copied' ? (
          <Check aria-hidden="true" className="size-4 text-success" />
        ) : (
          <Copy aria-hidden="true" className="size-4" />
        )}
      </button>
      <span role="status" className="sr-only">
        {state === 'copied' && 'Email address copied to clipboard.'}
        {state === 'failed' && 'Copy failed. Please select and copy the address manually.'}
      </span>
    </>
  );
}

export default function Contact() {
  const linkedin = profile.socials.find((s) => s.label === 'LinkedIn');
  const github = profile.socials.find((s) => s.label === 'GitHub');

  return (
    <Section id="contact" className="overflow-hidden">
      {/* Soft glow behind the section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -z-10 size-[40rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      <SectionHeading
        id="contact-heading"
        index="06"
        eyebrow="Contact"
        title="Have a Project in Mind? Let's Build Something Great Together."
      />

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <p className="text-lg text-pretty text-muted">
            Whether you have a role to fill, a product to build or just want to talk shop — my inbox
            is always open.
          </p>
          <AvailabilityBadge
            status={profile.availability.status}
            label={profile.availability.label}
            className="mt-6"
          />

          <ul className="mt-8 space-y-5">
            <ContactRow icon={Mail} label="Email">
              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="transition-colors hover:text-accent-text"
                >
                  {profile.email}
                </a>
                <CopyEmailButton email={profile.email} />
              </div>
            </ContactRow>
            {linkedin && (
              <ContactRow icon={linkedin.icon} label="LinkedIn">
                <a
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-accent-text"
                >
                  {linkedin.handle}
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </ContactRow>
            )}
            {github && (
              <ContactRow icon={github.icon} label="GitHub">
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-accent-text"
                >
                  {github.handle}
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </ContactRow>
            )}
            <ContactRow icon={MapPin} label="Location">
              {profile.location} <span className="text-muted">({profile.timezone})</span>
            </ContactRow>
            {profile.responseTime && (
              <ContactRow icon={Clock} label="Response time">
                {profile.responseTime}
              </ContactRow>
            )}
          </ul>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-7">
          <Card className="relative p-6 shadow-2xl shadow-accent/5 sm:p-8">
            <ContactForm />
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
