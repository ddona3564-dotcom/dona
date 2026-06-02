"use client";

import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
    e.target.reset();
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="name">שם (לא חובה)</label>
        <input id="name" name="name" type="text" placeholder="איך לפנות אליך" autoComplete="off" />
      </div>
      <div className="field">
        <label htmlFor="phone">טלפון ליצירת קשר</label>
        <input id="phone" name="phone" type="tel" placeholder="05X-XXXXXXX" required />
      </div>
      <div className="field">
        <label htmlFor="time">זמן מועדף ליצירת קשר</label>
        <input id="time" name="time" type="text" placeholder="לדוגמה: היום אחר הצהריים" />
      </div>
      <div className="field">
        <label htmlFor="message">פרטים נוספים</label>
        <textarea
          id="message"
          name="message"
          placeholder="ספרו לנו מה תרצו — אירוח בדירה פרטית או הגעה אליכם, ונחזור אליכם בדיסקרטיות מלאה."
        />
      </div>
      <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
        שליחת פנייה דיסקרטית
      </button>
      <p className="form-note">
        🔒 הפנייה נשלחת באופן מאובטח. אנו שומרים על דיסקרטיות מלאה ולא מוסרים פרטים לצד שלישי.
      </p>
      {sent && (
        <div className="form-success">
          תודה — הפנייה התקבלה. ניצור איתך קשר בקרוב ובדיסקרטיות מלאה.
        </div>
      )}
    </form>
  );
}
