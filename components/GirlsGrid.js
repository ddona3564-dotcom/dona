"use client";

import { useState } from "react";

const girls = [
  { name: "זואי", age: 25 },
  { name: "נינה", age: 24 },
  { name: "לילי", age: 22 },
  { name: "מיה", age: 26 },
  { name: "אושר", age: 26 },
  { name: "לינה", age: 22 },
  { name: "מילה", age: 22 },
  { name: "נטלי", age: 24 },
  { name: "ליה", age: 24 },
  { name: "שיר", age: 28 },
  { name: "אלין", age: 22 },
  { name: "עדי", age: 24 },
  { name: "בר", age: 24 },
  { name: "טל", age: 22 },
  { name: "בל", age: 23 },
  { name: "שירה", age: 23 },
  { name: "גיני", age: 24 },
  { name: "שיר", age: 25 },
  { name: "נור", age: 26 },
  { name: "אביבית", age: 36 },
  { name: "ניקול", age: 26 },
  { name: "רים", age: 28 },
  { name: "חנה", age: 22 },
  { name: "סשה", age: 23 },
  { name: "נטשה", age: 26 },
  { name: "אוליביה", age: 25 },
  { name: "ג׳ולי", age: 23 },
  { name: "צליל", age: 24 },
];

// קישור וואטסאפ/טלגרם — החליפו במספר / שם משתמש האמיתי
const TELEGRAM_USER = "your_agency";

export default function GirlsGrid() {
  const [active, setActive] = useState(null);

  return (
    <>
      <div className="girls-grid">
        {girls.map((g, i) => (
          <article className="girl-card" key={`${g.name}-${i}`}>
            <div className="girl-photo" onClick={() => setActive({ ...g, i })}>
              <span className="girl-initial">{g.name.charAt(0)}</span>
              <span className="girl-photo-hint">צפה בתמונות</span>
            </div>
            <div className="girl-info">
              <h4>{g.name}</h4>
              <span className="girl-age">בת {g.age}</span>
              <div className="girl-actions">
                <button
                  type="button"
                  className="girl-btn girl-btn-ghost"
                  onClick={() => setActive({ ...g, i })}
                >
                  צפה בתמונות
                </button>
                <a
                  className="girl-btn girl-btn-tg"
                  href={`https://t.me/${TELEGRAM_USER}?text=${encodeURIComponent(
                    `היי, אשמח לפרטים על ${g.name}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  פנו אליי בטלגרם
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {active && (
        <div className="lightbox" onClick={() => setActive(null)}>
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setActive(null)}
              aria-label="סגירה"
            >
              ✕
            </button>
            <div className="lightbox-photo">
              <span className="girl-initial">{active.name.charAt(0)}</span>
            </div>
            <h3>
              {active.name} <span className="gold-text">· בת {active.age}</span>
            </h3>
            <p className="lightbox-note">
              גלריית התמונות נטענת לפי בקשה. לקבלת תמונות נוספות ופרטים מלאים —
              פנו אלינו ישירות בטלגרם בדיסקרטיות מלאה.
            </p>
            <a
              className="btn btn-primary"
              href={`https://t.me/${TELEGRAM_USER}?text=${encodeURIComponent(
                `היי, אשמח לפרטים ותמונות של ${active.name}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              פנו אליי בטלגרם ⬅
            </a>
          </div>
        </div>
      )}
    </>
  );
}
