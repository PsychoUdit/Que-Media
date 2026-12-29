import { useEffect, useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { Reveal } from '../components/Reveal';

interface ContactPageProps {
  preselectedScope?: string;
}

interface SavedBrief {
  id: string;
  name: string;
  email: string;
  company: string;
  timeline: string;
  scopes: string[];
  brief: string;
  submittedAt: string;
}

const SCOPE_OPTIONS = [
  'Influencer Partnerships',
  'Social Amplification',
  'The Content Lab',
  'Talent Management',
];

const TIMELINE_OPTIONS = [
  'Immediate (4–6 weeks)',
  'Next Quarter',
  'Always-On Retainer',
  'Exploratory / Flexible',
];

const STORAGE_KEY = 'qae_last_brief';

export function ContactPage({ preselectedScope }: ContactPageProps) {
  const [selectedScopes, setSelectedScopes] = useState<string[]>(() =>
    preselectedScope && SCOPE_OPTIONS.includes(preselectedScope)
      ? [preselectedScope]
      : ['Influencer Partnerships']
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[0]);
  const [brief, setBrief] = useState('');
  const [error, setError] = useState('');
  const [submittedBrief, setSubmittedBrief] = useState<SavedBrief | null>(null);

  useEffect(() => {
    if (preselectedScope && SCOPE_OPTIONS.includes(preselectedScope)) {
      setSelectedScopes((prev) =>
        prev.includes(preselectedScope) ? prev : [...prev, preselectedScope]
      );
    }
  }, [preselectedScope]);

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) => {
      if (prev.includes(scope)) {
        return prev.length > 1 ? prev.filter((s) => s !== scope) : prev;
      }
      return [...prev, scope];
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Please enter your name and work email.');
      return;
    }
    setError('');
    const record: SavedBrief = {
      id: `QAE-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name.trim(),
      email: email.trim(),
      company: company.trim() || 'Independent',
      timeline,
      scopes: selectedScopes,
      brief: brief.trim(),
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota errors in restricted iframe environments
    }
    setSubmittedBrief(record);
  };

  const handleReset = () => {
    setSubmittedBrief(null);
    setName('');
    setEmail('');
    setCompany('');
    setBrief('');
    setError('');
  };

  return (
    <div>
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Studio Info & Dispatch */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-12">
            <div className="flex flex-col gap-5">
              <span
                className="font-label text-label-sm text-light-secondary animate-hero-rise"
                style={{ animationDelay: '40ms' }}
              >
                New Briefs · Pan-India
              </span>
              <h1
                className="font-display text-display-xl text-light-on-surface text-balance animate-hero-rise"
                style={{ animationDelay: '120ms' }}
              >
                Let&apos;s build your next campaign.
              </h1>
              <p
                className="font-body text-body-lg text-light-on-surface-variant animate-hero-rise"
                style={{ animationDelay: '200ms' }}
              >
                Share your campaign goals, target timeline, and required services. Our team responds within one business day.
              </p>
            </div>

            <Reveal
              delay={120}
              className="flex flex-col gap-6 pt-8 border-t-2 border-light-primary/20"
            >
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Direct Enquiries
                </span>
                <a
                  href="mailto:hello@qaemedia.in"
                  className="font-title text-title-lg text-light-on-surface hover:text-light-secondary transition-colors duration-150"
                >
                  hello@qaemedia.in
                </a>
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Network &amp; Hubs
                </span>
                <span className="font-body text-body-md text-light-on-surface">
                  Mumbai · Delhi NCR · Pan-India
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Social Channels
                </span>
                <div className="flex flex-wrap items-center gap-6">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="font-label text-label-lg text-light-on-surface hover:text-light-secondary transition-colors duration-150"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="font-label text-label-lg text-light-on-surface hover:text-light-secondary transition-colors duration-150"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noreferrer"
                    className="font-label text-label-lg text-light-on-surface hover:text-light-secondary transition-colors duration-150"
                  >
                    X (Twitter)
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Enquiry Form */}
          <Reveal
            variant="scale"
            delay={140}
            className="lg:col-span-7 bg-light-surface-container-low border border-light-outline-variant border-t-4 border-t-[#0B3F63] p-7 md:p-12"
          >
            {submittedBrief ? (
              <div className="flex flex-col gap-6 animate-fade-in">
                <div className="inline-flex items-center gap-2 text-light-secondary font-label text-label-sm">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Brief saved locally — summary ready for follow-up.</span>
                </div>

                <h2 className="font-headline text-headline-lg text-light-on-surface">
                  Thank you, {submittedBrief.name}.
                </h2>

                <div className="border-t border-b border-light-outline-variant divide-y divide-light-outline-variant">
                  <div className="py-3.5 flex items-center justify-between gap-4">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Reference
                    </span>
                    <span className="font-mono text-xs text-light-on-surface tabular-nums">
                      {submittedBrief.id} · {submittedBrief.submittedAt}
                    </span>
                  </div>
                  <div className="py-3.5 flex items-center justify-between gap-4">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Scope
                    </span>
                    <span className="font-body text-body-md text-light-on-surface text-right">
                      {submittedBrief.scopes.join(' · ')}
                    </span>
                  </div>
                  <div className="py-3.5 flex items-center justify-between gap-4">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Timeline
                    </span>
                    <span className="font-body text-body-md text-light-on-surface">
                      {submittedBrief.timeline}
                    </span>
                  </div>
                  <div className="py-3.5 flex items-center justify-between gap-4">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Reply Email
                    </span>
                    <span className="font-body text-body-md text-light-on-surface">
                      {submittedBrief.email}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="self-start bg-light-primary text-light-on-primary hover:bg-light-secondary px-7 py-3.5 font-label text-label-lg transition-colors duration-150 cursor-pointer"
                >
                  Send Another Brief
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
                <div className="flex flex-col gap-2.5">
                  <span className="font-label text-label-sm text-light-on-surface">
                    Scope of Interest
                  </span>
                  <div
                    className="flex flex-wrap items-center gap-2"
                    role="group"
                    aria-label="Select project scope"
                  >
                    {SCOPE_OPTIONS.map((scope) => {
                      const active = selectedScopes.includes(scope);
                      return (
                        <button
                          key={scope}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleScope(scope)}
                          className={`px-4 py-2 font-label text-label-sm border rounded-none transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                            active
                              ? 'bg-light-primary text-light-on-primary border-light-primary'
                              : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                          }`}
                        >
                          {scope}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="enquiry-name"
                      className="font-label text-label-sm text-light-on-surface"
                    >
                      Your Name
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Riya Mehta"
                      className="bg-light-surface-container-lowest border border-light-outline-variant focus:border-light-primary px-4 py-3 font-body text-body-md text-light-on-surface rounded-none outline-none transition-colors duration-150"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="enquiry-email"
                      className="font-label text-label-sm text-light-on-surface"
                    >
                      Work Email
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="riya@brand.in"
                      className="bg-light-surface-container-lowest border border-light-outline-variant focus:border-light-primary px-4 py-3 font-body text-body-md text-light-on-surface rounded-none outline-none transition-colors duration-150"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="enquiry-company"
                      className="font-label text-label-sm text-light-on-surface"
                    >
                      Company / Brand
                    </label>
                    <input
                      id="enquiry-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Brand or Agency Name"
                      className="bg-light-surface-container-lowest border border-light-outline-variant focus:border-light-primary px-4 py-3 font-body text-body-md text-light-on-surface rounded-none outline-none transition-colors duration-150"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="enquiry-timeline"
                      className="font-label text-label-sm text-light-on-surface"
                    >
                      Target Timeline
                    </label>
                    <select
                      id="enquiry-timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="bg-light-surface-container-lowest border border-light-outline-variant focus:border-light-primary px-4 py-3 font-body text-body-md text-light-on-surface rounded-none outline-none transition-colors duration-150"
                    >
                      {TIMELINE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="enquiry-brief"
                    className="font-label text-label-sm text-light-on-surface"
                  >
                    Project Brief
                  </label>
                  <textarea
                    id="enquiry-brief"
                    rows={4}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Tell us about your launch goals, target audience, creator fit, and key deliverables..."
                    className="bg-light-surface-container-lowest border border-light-outline-variant focus:border-light-primary px-4 py-3 font-body text-body-md text-light-on-surface rounded-none outline-none transition-colors duration-150 resize-y"
                  />
                </div>

                {error && (
                  <p role="alert" className="font-label text-label-sm text-light-error">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center bg-light-primary text-light-on-primary hover:bg-light-secondary active:bg-light-primary-container px-8 py-3.5 rounded-none font-label text-label-lg transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                  >
                    Send Project Brief
                  </button>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Saved locally in your browser
                  </span>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
