import { recruitment, socials } from '../data/chapter.js';
import './Recruitment.css';

// All text on this page comes from `recruitment` in src/data/chapter.js.
export default function Recruitment() {
  const activeSocials = socials.filter((s) => s.url);

  return (
    <>
      <header className="page-header">
        <div className="container">
          <h1>Recruitment</h1>
          <p>{recruitment.intro}</p>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <span className="eyebrow">This Semester</span>
          <h2 className="recruit-heading">Recruitment Events</h2>

          {recruitment.events.length === 0 ? (
            <div className="recruit-empty">
              <p>Event schedule coming soon. Check back later!</p>
            </div>
          ) : (
            <div className="event-grid">
              {recruitment.events.map((event) => (
                <article key={event.name} className="event-card">
                  <h3>{event.name}</h3>
                  <p className="event-when">
                    {event.date}
                    {event.time && ` · ${event.time}`}
                  </p>
                  {event.location && <p className="event-where">{event.location}</p>}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container recruit-contact">
          <h2 className="recruit-heading">Get in Touch</h2>
          <p>{recruitment.contactNote}</p>
          {activeSocials.length > 0 && (
            <div className="recruit-links">
              {activeSocials.map((s) => (
                <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="btn btn-primary">
                  {s.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
