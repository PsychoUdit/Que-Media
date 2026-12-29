import {
  PHILOSOPHY_PILLARS,
  STUDIO_IMAGES,
  STUDIO_ROLES,
} from '../data/studio';
import { StudioImage } from '../components/StudioImage';
import { Reveal } from '../components/Reveal';

export function AboutPage() {
  return (
    <div>
      {/* Studio Story Hero */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-14 md:pt-16 pb-20 md:pb-24 border-b border-light-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 md:mb-16">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <span
              className="font-label text-label-sm text-light-secondary animate-hero-rise"
              style={{ animationDelay: '40ms' }}
            >
              About the Studio
            </span>
            <h1
              className="font-display text-display-xl text-light-on-surface text-balance animate-hero-rise"
              style={{ animationDelay: '120ms' }}
            >
              Born from genuine care for craft, culture, and detail.
            </h1>
          </div>
          <div
            className="lg:col-span-4 animate-hero-rise"
            style={{ animationDelay: '200ms' }}
          >
            <p className="font-body text-body-lg text-light-on-surface-variant">
              We started when social campaigns began feeling rushed and details slipped through—asking how to build creator-led brand stories with deeper care and sharper execution.
            </p>
          </div>
        </div>

        <div
          className="aspect-video w-full bg-light-surface-container overflow-hidden border border-light-outline-variant animate-hero-frame"
          style={{ animationDelay: '240ms' }}
        >
          <StudioImage
            src={STUDIO_IMAGES.aboutTeam}
            alt="QAE Media team reviewing campaign storyboards and creator frames at studio table"
            label="QAE Media Studio Team"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Founders & Origin Story */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24 border-b border-light-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
          <Reveal className="lg:col-span-4 flex flex-col gap-3">
            <span className="font-label text-label-sm text-light-secondary">
              Founders &amp; Story
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              It all started with one honest conversation.
            </h2>
          </Reveal>

          <div className="lg:col-span-8 flex flex-col gap-10">
            <Reveal delay={70}>
              <p className="font-display text-2xl md:text-3xl leading-snug text-light-on-surface text-pretty max-w-prose">
                Qae is founded by Siddharth and Abhishek, former lawyers with a genuine curiosity for the internet, content and strategy.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              <Reveal delay={120} className="h-full">
                <article className="group relative h-full bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary p-7 md:p-8 flex flex-col gap-3 transition-all duration-300 hover:-translate-y-0.5 overflow-hidden">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#F52679] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                  />
                  <span className="font-label text-label-sm text-light-secondary tabular-nums">
                    01. Co-Founder
                  </span>
                  <h3 className="font-headline text-headline-md text-light-on-surface">
                    Siddharth
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Siddharth completed his legal education and transitioned into marketing. Over the past four years, he has worked across the full spectrum of marketing. He has also built new service verticals in the creator ecosystem, while developing a pan-India network of influencers and brands.
                  </p>
                </article>
              </Reveal>

              <Reveal delay={200} className="h-full">
                <article className="group relative h-full bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary p-7 md:p-8 flex flex-col gap-3 transition-all duration-300 hover:-translate-y-0.5 overflow-hidden">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#0B3F63] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                  />
                  <span className="font-label text-label-sm text-light-secondary tabular-nums">
                    02. Co-Founder
                  </span>
                  <h3 className="font-headline text-headline-md text-light-on-surface">
                    Abhishek
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Abhishek has practised law. He has worked on intellectual property matters for leading consumer brands and entertainment labels, advised clients in the technology space, and been involved in complex cross-border transactions.
                  </p>
                </article>
              </Reveal>
            </div>

            <Reveal variant="line" delay={100} duration={750}>
              <div className="h-[2px] w-full bg-gradient-to-r from-[#0B3F63] via-[#F52679] to-[#D8EE5B]" />
            </Reveal>

            <Reveal delay={140} className="flex flex-col gap-4 max-w-prose">
              <p className="font-body text-body-lg text-light-on-surface-variant">
                Branded content on social media had started to look, feel, and sound the same. At some point, the brief became a checklist, and the checklist became the norm. The attention to detail and care that every piece of content deserves slowly stopped being part of the conversation.
              </p>
              <p className="font-body text-body-lg text-light-on-surface">
                Qae Media was built to solve for that gap. That content reaching a million should still feel like it was made for one. The stubborn belief that scale and quality are not mutually exclusive guides every decision the team makes.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Creative Philosophy */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24 border-b border-light-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 mb-10">
          <Reveal className="lg:col-span-4 flex flex-col gap-2">
            <span className="font-label text-label-sm text-light-secondary">
              Creative Philosophy
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              Three pillars behind every campaign
            </h2>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-8 flex items-end">
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
              Culture · Influence · Community · Impact. Every campaign, content format, and talent alliance is built around long-term cultural relevance rather than fleeting checklists.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {PHILOSOPHY_PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.index} delay={idx * 85} className="h-full">
              <article className="h-full bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary p-7 md:p-8 flex flex-col gap-4 transition-all duration-300 hover:-translate-y-0.5">
                <span className="font-label text-label-sm text-light-secondary tabular-nums">
                  {pillar.index}. {pillar.label}
                </span>
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  {pillar.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {pillar.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Studio Leadership & Core Roles */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
          <Reveal className="lg:col-span-4 flex flex-col gap-2">
            <span className="font-label text-label-sm text-light-secondary">
              How We Work
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface">
              Core studio functions
            </h2>
          </Reveal>

          <div className="lg:col-span-8 flex flex-col divide-y divide-light-outline-variant border-t border-b border-light-outline-variant">
            {STUDIO_ROLES.map((item, idx) => (
              <Reveal
                key={item.role}
                delay={idx * 65}
                className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <span className="font-title text-title-lg text-light-on-surface">
                  {item.role}
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {item.focus}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
