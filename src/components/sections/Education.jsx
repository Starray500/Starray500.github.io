import { Award, ExternalLink, GraduationCap } from 'lucide-react';
import { certifications, education } from '../../data/education.js';
import Card from '../ui/Card.jsx';
import Reveal from '../ui/Reveal.jsx';
import Section from '../ui/Section.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';

export default function Education() {
  return (
    <Section id="education">
      <SectionHeading
        id="education-heading"
        index="05"
        eyebrow="Education"
        title="Education & certifications."
        description="A solid foundation in computer science, kept sharp with continuous, hands-on learning."
      />

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
        <div>
          <h3 className="mb-5 flex items-center gap-2.5 font-display text-xl font-semibold text-text">
            <GraduationCap aria-hidden="true" className="size-5 text-accent-text" />
            Education
          </h3>
          <ul className="space-y-5">
            {education.map((item, i) => (
              <Reveal as="li" key={item.id} delay={i * 80}>
                <Card interactive className="p-6">
                  <p className="font-mono text-sm text-accent-text">
                    {item.start === item.end ? item.end : `${item.start} – ${item.end}`}
                  </p>
                  <h4 className="mt-2 font-display text-lg font-semibold text-text">
                    {item.qualification}, {item.field}
                  </h4>
                  <p className="mt-0.5 font-medium text-muted">{item.institution}</p>
                  {item.details && (
                    <p className="mt-3 text-sm text-pretty text-muted">{item.details}</p>
                  )}
                </Card>
              </Reveal>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 flex items-center gap-2.5 font-display text-xl font-semibold text-text">
            <Award aria-hidden="true" className="size-5 text-accent-text" />
            Certifications &amp; courses
          </h3>
          <Reveal>
            <Card>
              <ul>
                {certifications.map((cert) => (
                  <li
                    key={cert.id}
                    className="flex items-start gap-4 border-b border-border p-5 last:border-b-0"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent-text ring-1 ring-accent/20">
                      <Award aria-hidden="true" className="size-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-medium text-text">{cert.name}</h4>
                      <p className="mt-0.5 text-sm text-muted">
                        {cert.issuer} · {cert.year}
                      </p>
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-accent-text hover:underline"
                        >
                          View credential
                          <ExternalLink aria-hidden="true" className="size-3.5" />
                          <span className="sr-only"> for {cert.name} (opens in new tab)</span>
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
