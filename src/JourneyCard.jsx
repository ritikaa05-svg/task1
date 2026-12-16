import { useState } from "react";
import "./JourneyCard.css";

/**
 * Reusable card.
 * - Hover: illustration lifts / scales, arrow button fades in.
 * - Click arrow: card flips its body to a "what you get" list (click again to return).
 */
export default function JourneyCard({ step }) {
  const { id, title, subtitle, description, more, color, image, imageAlt, imageSide } = step;
  const [open, setOpen] = useState(false);

  return (
    <article
      className={`jc jc--img-${imageSide} ${open ? "is-open" : ""}`}
      style={{ "--card-color": color }}
    >
      <img className="jc__img" src={image} alt={imageAlt} draggable="false" />

      <div className="jc__body">
        <h3 className="jc__title">{title}</h3>
        <p className="jc__subtitle">{subtitle}</p>

        <div className="jc__swap">
          <p className="jc__desc" aria-hidden={open}>{description}</p>
          <ul className="jc__list" id={`more-${id}`} aria-hidden={!open}>
            {more.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      </div>

      <button
        type="button"
        className="jc__arrow"
        aria-expanded={open}
        aria-controls={`more-${id}`}
        aria-label={open ? `Show summary of ${title}` : `Show highlights of ${title}`}
        onClick={() => setOpen((o) => !o)}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </button>
    </article>
  );
}
