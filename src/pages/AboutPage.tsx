import {
  PHILOSOPHY_PILLARS,
  STUDIO_IMAGES,
  STUDIO_ROLES,
} from '../data/studio';
import { StudioImage } from '../components/StudioImage';

export function AboutPage() {
  return (
    <div className="animate-fade-in">
      {/* Studio Story Hero */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-14 md:pt-16 pb-20 md:pb-24 border-b border-light-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 md:mb-16">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <span className="font-label text-label-sm text-light-secondary">
              About the Studio
            </span>
            <h1 className="font-display text-display-xl text-light-on-surface text-balance">
              Born from genuine care for craft, culture, and detail.
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="font-body text-body-lg text-light-on-surface-variant">
              We started when campaigns began feeling rushed and details slipped through—asking how to build brand stories with deeper care and cinema-grade execution.
            </p>
          </div>
        </div>

        <div className="aspect-video w-full bg-light-surface-container overflow-hidden border border-light-outline-variant">
          <StudioImage
            src={STUDIO_IMAGES.aboutTeam}
            alt="QAE Media creative team reviewing storyboards and contact sheets in sunlit studio"
            label="QAE Media Studio Team"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Founders & Origin Story */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24 border-b border-light-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
          <div className="lg:col-span-4 flex flex-col gap-3">
            <span className="font-label text-label-sm text-light-secondary">
              Founders &amp; Story
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              It all started with one honest conversation.
            </h2>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-10">
            <p className="font-display text-2xl md:text-3xl leading-snug text-light-on-surface text-pretty max-w-prose">
              Qae is founded by Siddharth and Abhishek, former lawyers with a genuine curiosity for the internet, content and strategy.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              <article className="h-full bg-light-surface-container-low border border-light-outline-variant p-7 md:p-8 flex flex-col gap-3">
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

              <article className="h-full bg-light-surface-container-low border border-light-outline-variant p-7 md:p-8 flex flex-col gap-3">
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
            </div>

            <div className="flex flex-col gap-4 pt-8 border-t border-light-outline-variant max-w-prose">
              <p className="font-body text-body-lg text-light-on-surface-variant">
                Branded content on social media had started to look, feel, and sound the same. At some point, the brief became a checklist, and the checklist became the norm. The attention to detail and care that every piece of content deserves slowly stopped being part of the conversation.
              </p>
              <p className="font-body text-body-lg text-light-on-surface">
                Qae Media was built to solve for that gap. That content reaching a million should still feel like it was made for one. The stubborn belief that scale and quality are not mutually exclusive guides every decision the team makes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Creative Philosophy */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24 border-b border-light-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 mb-10">
          <div className="lg:col-span-4 flex flex-col gap-2">
            <span className="font-label text-label-sm text-light-secondary">
              Creative Philosophy
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              Three pillars behind every frame
            </h2>
          </div>
          <div className="lg:col-span-8 flex items-end">
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
              Culture · Influence · Community · Impact. Every film, identity, and campaign is built around long-term cultural relevance rather than fleeting trends.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {PHILOSOPHY_PILLARS.map((pillar) => (
            <article
              key={pillar.index}
              className="h-full bg-light-surface-container-low border border-light-outline-variant p-7 md:p-8 flex flex-col gap-4"
            >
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
          ))}
        </div>
      </section>

      {/* Studio Leadership & Core Roles */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
          <div className="lg:col-span-4 flex flex-col gap-2">
            <span className="font-label text-label-sm text-light-secondary">
              Leadership &amp; Crew
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface">
              Core studio roles
            </h2>
          </div>

          <div className="lg:col-span-8 flex flex-col divide-y divide-light-outline-variant border-t border-b border-light-outline-variant">
            {STUDIO_ROLES.map((item) => (
              <div
                key={item.role}
                className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <span className="font-title text-title-lg text-light-on-surface">
                  {item.role}
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {item.focus}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
