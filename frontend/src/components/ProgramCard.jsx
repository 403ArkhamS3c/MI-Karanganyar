import { BookOpen, HeartHandshake, Sparkles } from 'lucide-react';

const iconMap = {
  tahfidz: BookOpen,
  akhlak: HeartHandshake,
  sains: Sparkles,
};

export default function ProgramCard({
  title,
  description,
  bgColor = 'var(--color-sky-tint)',
  badgeText = 'Program Unggulan',
  iconKey,
  symbol = '✦',
}) {
  const IconComponent = iconKey ? iconMap[iconKey] : null;

  return (
    <article
      style={{
        backgroundColor: bgColor,
        padding: '28px',
        borderRadius: 'var(--radius-md)',
        border: '1px solid rgba(56, 86, 109, 0.08)',
        boxShadow: 'var(--shadow-soft)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '16px',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '18px',
          }}
        >
          <div
            style={{
              width: '46px',
              height: '46px',
              borderRadius: '14px',
              backgroundColor: 'var(--color-white)',
              color: 'var(--color-text-blue)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '1.1rem',
              boxShadow: '0 4px 12px rgba(56, 86, 109, 0.06)',
            }}
          >
            {IconComponent ? <IconComponent size={22} strokeWidth={2.2} /> : symbol}
          </div>

          <span
            style={{
              backgroundColor: 'var(--color-white)',
              color: 'var(--color-text-blue)',
              padding: '4px 12px',
              borderRadius: '999px',
              fontSize: '0.76rem',
              fontWeight: 600,
            }}
          >
            {badgeText}
          </span>
        </div>

        <h3
          style={{
            fontSize: '1.22rem',
            fontWeight: 700,
            marginBottom: '10px',
            color: 'var(--color-text-blue)',
          }}
        >
          {title}
        </h3>

        <p
          style={{
            fontSize: '0.95rem',
            color: 'var(--color-text-muted)',
            lineHeight: 1.6,
          }}
        >
          {description}
        </p>
      </div>
    </article>
  );
}