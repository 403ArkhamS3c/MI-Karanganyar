import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
} from 'lucide-react';
import { truncate } from '../utils/format';

const DAY_LABELS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

function resolveMediaUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith('data:')) {
    return trimmed;
  }

  const baseUrl = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
  const normalizedPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return baseUrl ? `${baseUrl}${normalizedPath}` : normalizedPath;
}

function getAgendaImage(item) {
  const raw =
    item?.image ||
    item?.image_url ||
    item?.cover_image ||
    item?.cover_url ||
    item?.thumbnail ||
    item?.thumbnail_url ||
    item?.photo ||
    item?.banner ||
    '';
  return resolveMediaUrl(raw);
}

function getAgendaCategory(item) {
  const raw =
    item?.category ||
    item?.category_name ||
    item?.type ||
    item?.tag ||
    'Kegiatan';
  return typeof raw === 'string' && raw.trim() ? raw.trim() : 'Kegiatan';
}

function parseDateSafe(iso) {
  if (!iso) return null;
  const parsed = new Date(iso);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function formatDateLabel(startIso, endIso) {
  const start = parseDateSafe(startIso);
  if (!start) return 'Jadwal menyusul';

  const end = parseDateSafe(endIso);
  const startText = start.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  if (!end) return startText;

  const sameDay =
    start.getFullYear() === end.getFullYear() &&
    start.getMonth() === end.getMonth() &&
    start.getDate() === end.getDate();

  if (sameDay) return startText;

  const sameMonth =
    start.getFullYear() === end.getFullYear() &&
    start.getMonth() === end.getMonth();

  const endText = sameMonth
    ? String(end.getDate())
    : end.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });

  return `${start.getDate()} - ${endText} ${start.toLocaleDateString('id-ID', {
    month: 'short',
    year: 'numeric',
  })}`;
}

function formatTimeLabel(item) {
  if (item?.time_label) return item.time_label;
  if (item?.time) return item.time;

  const start = parseDateSafe(item?.start_time);
  if (!start) return '';

  const hh = String(start.getHours()).padStart(2, '0');
  const mm = String(start.getMinutes()).padStart(2, '0');
  if (hh === '00' && mm === '00') return '';
  return `${hh}.${mm} WIB`;
}

function toDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function buildCalendarCells(year, month) {
  const firstOfMonth = new Date(year, month, 1);
  const startOffset = firstOfMonth.getDay();
  const gridStart = new Date(year, month, 1 - startOffset);

  return Array.from({ length: 42 }, (_, idx) => {
    const date = new Date(
      gridStart.getFullYear(),
      gridStart.getMonth(),
      gridStart.getDate() + idx
    );
    return {
      key: toDateKey(date),
      day: date.getDate(),
      inMonth: date.getMonth() === month,
      date,
    };
  });
}

function getAgendaHref(item) {
  if (item?.slug) return `/agenda/${item.slug}`;
  if (item?.id) return `/agenda?highlight=${item.id}`;
  return '/agenda';
}

export default function AgendaSection({ agendas = [], loading = false }) {
  const items = useMemo(
    () => (Array.isArray(agendas) ? agendas : []),
    [agendas]
  );

  const initialDate = useMemo(() => {
    for (const item of items) {
      const d = parseDateSafe(item?.start_time || item?.date);
      if (d) return d;
    }
    return new Date();
  }, [items]);

  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());
  const [selectedKey, setSelectedKey] = useState(toDateKey(initialDate));

  useEffect(() => {
    if (!items.length) return;
    const first = parseDateSafe(items[0]?.start_time || items[0]?.date);
    if (first) {
      setViewYear(first.getFullYear());
      setViewMonth(first.getMonth());
      setSelectedKey(toDateKey(first));
    }
  }, [items]);

  const agendasByDate = useMemo(() => {
    const map = new Map();
    for (const item of items) {
      const start = parseDateSafe(item?.start_time || item?.date);
      if (!start) continue;

      const end = parseDateSafe(item?.end_time) || start;
      const cursor = new Date(
        start.getFullYear(),
        start.getMonth(),
        start.getDate()
      );
      const last = new Date(
        end.getFullYear(),
        end.getMonth(),
        end.getDate()
      );

      let guard = 0;
      while (cursor <= last && guard < 366) {
        const key = toDateKey(cursor);
        const list = map.get(key) || [];
        list.push(item);
        map.set(key, list);
        cursor.setDate(cursor.getDate() + 1);
        guard += 1;
      }
    }
    return map;
  }, [items]);

  const cells = useMemo(
    () => buildCalendarCells(viewYear, viewMonth),
    [viewYear, viewMonth]
  );

  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString(
    'id-ID',
    { month: 'long', year: 'numeric' }
  );

  const selectedAgendas = agendasByDate.get(selectedKey) || [];
  const visibleAgendas = useMemo(() => {
    if (selectedAgendas.length > 0) {
      return [...selectedAgendas, ...items.filter((x) => !selectedAgendas.includes(x))].slice(0, 3);
    }
    return items.slice(0, 3);
  }, [items, selectedAgendas]);

  function prevMonth() {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  }

  function nextMonth() {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  }

  return (
    <section className="section agenda-ref" id="agenda">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="kicker">Jadwal Kegiatan</p>
            <h2 className="section-title">Agenda Kegiatan</h2>
          </div>
          <Link to="/agenda" className="text-link">
            Semua agenda
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="agenda-ref__grid">
          {/* Kalender Agenda */}
          <aside className="agenda-calendar" aria-label="Kalender Agenda">
            <h3 className="agenda-calendar__title">Kalender Agenda</h3>

            <div className="agenda-calendar__nav">
              <button
                type="button"
                className="agenda-calendar__btn"
                onClick={prevMonth}
                aria-label="Bulan sebelumnya"
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <span className="agenda-calendar__month">{monthLabel}</span>
              <button
                type="button"
                className="agenda-calendar__btn"
                onClick={nextMonth}
                aria-label="Bulan berikutnya"
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="agenda-calendar__weekdays">
              {DAY_LABELS.map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>

            <div className="agenda-calendar__days">
              {cells.map((cell) => {
                const hasEvent = agendasByDate.has(cell.key);
                const isSelected = cell.key === selectedKey;
                return (
                  <button
                    key={cell.key}
                    type="button"
                    onClick={() => {
                      setSelectedKey(cell.key);
                      setViewYear(cell.date.getFullYear());
                      setViewMonth(cell.date.getMonth());
                    }}
                    className={[
                      'agenda-calendar__day',
                      !cell.inMonth ? 'is-outside' : '',
                      hasEvent ? 'has-event' : '',
                      isSelected ? 'is-selected' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    <span>{cell.day}</span>
                  </button>
                );
              })}
            </div>

            <div className="agenda-calendar__summary">
              <span className="agenda-calendar__summary-icon" aria-hidden="true">
                <Calendar size={16} />
              </span>
              <div className="agenda-calendar__summary-body">
                {selectedAgendas.length > 0 ? (
                  <>
                    <strong>
                      {parseDateSafe(selectedKey)?.toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </strong>
                    <p>{selectedAgendas[0].title || selectedAgendas[0].name}</p>
                  </>
                ) : (
                  <>
                    <strong>Agenda</strong>
                    <p>Pilih tanggal bertanda untuk melihat kegiatan.</p>
                  </>
                )}
              </div>
            </div>
          </aside>

          {/* Daftar Kartu Agenda */}
          <div className="agenda-ref__list">
            {loading ? (
              [0, 1, 2].map((idx) => (
                <div className="agenda-ref-card agenda-ref-card--skeleton" key={idx}>
                  <div className="skeleton agenda-ref-card__media" />
                  <div className="agenda-ref-card__content">
                    <div className="skeleton skeleton--line skeleton--short" />
                    <div className="skeleton skeleton--line skeleton--medium" />
                    <div className="skeleton skeleton--line" />
                  </div>
                </div>
              ))
            ) : visibleAgendas.length === 0 ? (
              <div className="empty-state">Belum ada agenda kegiatan.</div>
            ) : (
              visibleAgendas.map((item, idx) => {
                const title = item.title || item.name || 'Kegiatan Madrasah';
                const category = getAgendaCategory(item);
                const dateLabel = formatDateLabel(
                  item.start_time || item.date,
                  item.end_time
                );
                const timeLabel = formatTimeLabel(item);
                const imageUrl = getAgendaImage(item);
                const description = item.description || item.summary || '';

                return (
                  <article
                    className="agenda-ref-card"
                    key={item.id || item.slug || idx}
                  >
                    {imageUrl && (
                      <div className="agenda-ref-card__media">
                        <img src={imageUrl} alt={title} loading="lazy" />
                      </div>
                    )}

                    <div className="agenda-ref-card__content">
                      <span className="agenda-ref-card__badge">{category}</span>
                      <h3 className="agenda-ref-card__title">{title}</h3>

                      <div className="agenda-ref-card__meta">
                        <span>
                          <Calendar size={14} aria-hidden="true" />
                          {dateLabel}
                        </span>
                        {timeLabel && (
                          <span>
                            <Clock size={14} aria-hidden="true" />
                            {timeLabel}
                          </span>
                        )}
                      </div>

                      {item.location && (
                        <p className="agenda-ref-card__location">
                          <MapPin size={14} aria-hidden="true" />
                          {item.location}
                        </p>
                      )}

                      {description && (
                        <p className="agenda-ref-card__desc">
                          {truncate(description, 150)}
                        </p>
                      )}
                    </div>

                    <div className="agenda-ref-card__action">
                      <Link to={getAgendaHref(item)} className="agenda-ref-card__btn">
                        Selengkapnya
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}