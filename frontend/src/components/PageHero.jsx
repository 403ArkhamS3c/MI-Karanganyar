import { Reveal, SplitText } from './Motion';

export default function PageHero({ eyebrow, title, accent, description, meta }) {
  return (
    <section className="page-hero">
      <div className="page-hero__grid" aria-hidden="true" />
      <div className="page-hero__glow page-hero__glow--rose" aria-hidden="true" />
      <div className="page-hero__glow page-hero__glow--blue" aria-hidden="true" />
      <div className="page-hero__ring" aria-hidden="true" />

      <div className="container page-hero__inner">
        {eyebrow && (
          <Reveal className="eyebrow eyebrow--light" variant="fade">
            <span className="eyebrow__line" aria-hidden="true" />
            {eyebrow}
          </Reveal>
        )}

        <h1 className="page-hero__title">
          <SplitText text={title} />
          {accent && (
            <span className="page-hero__accent">
              {' '}
              <SplitText text={accent} delay={150} />
            </span>
          )}
        </h1>

        {description && (
          <Reveal as="p" className="page-hero__desc" delay={140}>
            {description}
          </Reveal>
        )}

        {meta && <Reveal delay={220}>{meta}</Reveal>}
      </div>
    </section>
  );
}
