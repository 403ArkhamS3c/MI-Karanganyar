export default function PageHero({ eyebrow, title, accent, description, meta }) {
  return (
    <section className="page-hero">
      <div className="container page-hero__inner">
        {eyebrow && <p className="kicker">{eyebrow}</p>}
        <h1>
          {title}
          {accent && <span> {accent}</span>}
        </h1>
        {description && <p className="page-hero__desc">{description}</p>}
        {meta && <div className="page-hero__meta">{meta}</div>}
      </div>
    </section>
  );
}
