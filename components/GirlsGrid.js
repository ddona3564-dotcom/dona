"use client";

import { useState } from "react";

const girls = [
  { name: "זואי", age: 25, img: "/01f038f2-a03b-4fa8-9723-8ece9ff2f552.jpeg" },
  { name: "נינה", age: 24, img: "/02986d76-c461-4adf-a840-afd75736a8ad.jpeg" },
  { name: "לילי", age: 22, img: "/08710362-c89c-4dfa-ab3d-1ac864b3a012.jpeg" },
  { name: "מיה", age: 26, img: "/0bf2107e-3abb-4dc6-834a-bc81be4ba1ea.jpeg" },
  { name: "אושר", age: 26, img: "/0ecd4f02-9b12-4fe9-aab9-1442b2737b7c.jpeg" },
  { name: "לינה", age: 22, img: "/1d1b3de6-40c7-421d-81b6-cb66486daece.jpeg" },
  { name: "מילה", age: 22, img: "/1f35c62d-2226-495f-9f0d-4ad90331199e.jpeg" },
  { name: "נטלי", age: 24, img: "/271206ee-7381-4b05-9256-f40a015b6da0.jpeg" },
  { name: "ליה", age: 24, img: "/282d4512-5b84-4cc4-abc8-9661f37fb26d.jpeg" },
  { name: "שיר", age: 28, img: "/36434ac9-a15f-4e14-91a5-f22217cd57db.jpeg" },
  { name: "אלין", age: 22, img: "/3831c02e-2811-4939-8821-b2fb88071b0f.jpeg" },
  { name: "עדי", age: 24, img: "/41ae9c88-0cab-4406-9d05-8aed4f68e496.jpeg" },
  { name: "בר", age: 24, img: "/4755be93-d371-49a8-a9a6-99dfbe85d019.jpeg" },
  { name: "טל", age: 22, img: "/4fbc7461-c296-446a-ad7d-e63594ffdf85.jpeg" },
  { name: "בל", age: 23, img: "/58ff76d0-1399-4d16-91eb-812672a53ca2.jpeg" },
  { name: "שירה", age: 23, img: "/5db6c131-f938-4417-ab65-7b79732b2899.jpeg" },
  { name: "גיני", age: 24, img: "/677baa1b-6263-45bb-9c22-dadda6921083.jpeg" },
  { name: "שיר", age: 25, img: "/743575ca-b5cd-4fd4-8045-0d963970b0fb.jpeg" },
  { name: "נור", age: 26, img: "/79834b62-1031-42b3-8437-3c71ea4a7c86.jpeg" },
  { name: "אביבית", age: 36, img: "/81eeaea2-0b32-4b15-a2b5-2b840704a789.jpeg" },
  { name: "ניקול", age: 26, img: "/82f54f6f-4c65-42be-8360-b1de180695cd.jpeg" },
  { name: "רים", age: 28, img: "/9c316ac9-5080-4a95-8263-ecd9fec4aa86.jpeg" },
  { name: "חנה", age: 22, img: "/c2cc091b-9617-45fc-8c04-7c63f5f93e1a.jpeg" },
  { name: "סשה", age: 23, img: "/d855384f-7d70-4f3b-a3ab-8448c322d2c6.jpeg" },
  { name: "נטשה", age: 26, img: "/e14fd96b-0a66-4afa-8652-db4df5e92134.jpeg" },
  { name: "אוליביה", age: 25, img: "/eb037718-d9a9-4822-8074-87a784fa88be.jpeg" },
  { name: "ג׳ולי", age: 23, img: "/eb67f707-9a64-422d-bdf4-86c3cd6763b7.jpeg" },
  { name: "צליל", age: 24, img: "/fa4b6748-214e-41c7-b1fb-3397ae8e301f.jpeg" },
];

// קישור וואטסאפ/טלגרם — החליפו במספר / שם משתמש האמיתי
const TELEGRAM_USER = "pinkpussyfit1";

export default function GirlsGrid() {
  const [active, setActive] = useState(null);

  return (
    <>
      <div className="girls-grid">
        {girls.map((g, i) => (
          <article className="girl-card" key={`${g.name}-${i}`}>
            <div className="girl-photo" onClick={() => setActive({ ...g, i })}>
              <img src={g.img} alt={g.name} className="girl-img" loading="lazy" />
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
              <img src={active.img} alt={active.name} className="girl-img" />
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
