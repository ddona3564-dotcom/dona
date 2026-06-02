import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import GirlsGrid from "@/components/GirlsGrid";

const values = [
  {
    icon: "✦",
    title: "איכות ללא פשרות",
    text: "כל פרט נבחר בקפידה — מהאווירה ועד לרמת השירות הגבוהה.",
  },
  {
    icon: "♦",
    title: "דיסקרטיות מלאה",
    text: "פרטיות מוחלטת ושמירה קפדנית על המידע שלך, בכל שלב.",
  },
  {
    icon: "✧",
    title: "יחס אישי",
    text: "ליווי צמוד והתאמת החוויה לצרכים האישיים של כל אורח.",
  },
  {
    icon: "❖",
    title: "מקצועיות ואמינות",
    text: "סטנדרטים מוקפדים וצוות שנבחר בקפידה רבה.",
  },
];

const services = [
  {
    tag: "אירוח פרטי",
    title: "אירוח בדירה פרטית",
    text: "דירה אלגנטית, נקייה ומעוצבת — מרחב רגוע ודיסקרטי המוכן לקבל אתכם.",
    points: ["אווירה שקטה ומכבדת", "מיקום נוח ודיסקרטי", "סביבה מוקפדת לפרטיותכם"],
  },
  {
    tag: "הגעה אליכם",
    title: "שירות עד הבית / מלון",
    text: "מעדיפים את הסביבה שלכם? נגיע עד אליכם עם אותה רמת שירות ומקצועיות.",
    points: ["הגעה לבית או למלון", "תיאום גמיש ונוח", "ליווי לאורך כל הדרך"],
  },
  {
    tag: "חוויה מותאמת",
    title: "ליווי אישי ופינוק",
    text: "חוויה אלגנטית ומוקפדת, מותאמת לקצב ולהעדפות האישיות שלכם.",
    points: ["התאמה אישית מלאה", "רגעים של רוגע ואיזון", "יחס חם ומקצועי"],
  },
];

const steps = [
  { n: "01", title: "פנייה דיסקרטית", text: "יוצרים קשר בערוץ הנוח לכם — בשיחה או בהודעה." },
  { n: "02", title: "תיאום והתאמה", text: "מתאמים זמן, מיקום ומתאימים את החוויה להעדפותיכם." },
  { n: "03", title: "החוויה עצמה", text: "אירוח אלגנטי ומוקפד, עם יחס אישי לכל אורך הדרך." },
  { n: "04", title: "שקט ופרטיות", text: "דיסקרטיות מלאה לפני, במהלך ואחרי — תמיד." },
];

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        {/* ---------- HERO ---------- */}
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <Reveal as="span" className="eyebrow">
                חוויית אירוח יוקרתית
              </Reveal>
              <Reveal as="h1" delay={80}>
                רגע של <em>שקט</em> ופינוק
                <br />
                ברמה הגבוהה ביותר
              </Reveal>
              <Reveal as="p" className="hero-lead" delay={160}>
                אנחנו מציעים חוויית אירוח יוקרתית, פרטית ודיסקרטית — עם דגש על
                איכות, שירות אישי וסטנדרטים מוקפדים לכל אורך הדרך.
              </Reveal>
              <Reveal className="hero-actions" delay={240}>
                <a href="#contact" className="btn btn-primary">
                  לתיאום דיסקרטי ⬅
                </a>
                <a href="#services" className="btn btn-ghost">
                  גלו את השירותים
                </a>
              </Reveal>
              <Reveal className="hero-stats" delay={320}>
                <div className="stat">
                  <div className="num">100%</div>
                  <div className="label">דיסקרטיות</div>
                </div>
                <div className="stat">
                  <div className="num">24/7</div>
                  <div className="label">זמינות לתיאום</div>
                </div>
                <div className="stat">
                  <div className="num">⭐️</div>
                  <div className="label">סטנדרט יוקרתי</div>
                </div>
              </Reveal>
            </div>
            <Reveal className="hero-visual" delay={200}>
              <div className="hero-monogram">L</div>
              <div className="hero-badge">
                <div className="t">חוויה אלגנטית ומוקפדת</div>
                <div className="s">פרטיות · נוחות · יחס אישי</div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- GIRLS ---------- */}
        <section id="girls">
          <div className="container">
            <Reveal>
              <span className="eyebrow">הסוכנות של דנה</span>
              <h2 className="section-title">בחרו את הנערה המועדפת עליכם</h2>
              <p className="section-intro">
                סוכנות נערות פרימיום — מבחר מנצח של בנות איכותיות וייחודיות.
                בחרו את הנערה המועדפת עליכם וצרו קשר ישירות בטלגרם, בדיסקרטיות
                מלאה. כל הנערות בנות 18+.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <GirlsGrid />
            </Reveal>
          </div>
        </section>

        {/* ---------- ABOUT ---------- */}
        <section id="about">
          <div className="container about-grid">
            <Reveal className="about-text">
              <span className="eyebrow">אודותינו</span>
              <h2 className="section-title">
                כל פרט אצלנו נבחר <span className="gold-text">בקפידה</span>
              </h2>
              <p>
                החל מהאווירה, דרך היחס האישי ועד לרמת השירות הגבוהה — אנו שמים
                דגש על מקצועיות, אמינות ודיסקרטיות מלאה, כדי שתוכלו להרגיש בנוח
                ולהתמסר לרגע של שקט ופינוק אמיתי.
              </p>
              <p>
                אנו מאמינים שכל אחד ראוי לקחת הפסקה מהשגרה וליהנות מרגעים של
                רוגע, איזון והתחדשות — בחוויה נעימה, רגועה ומכבדת.
              </p>
            </Reveal>
            <Reveal className="about-frame" delay={120}>
              {values.map((v) => (
                <div className="value-row" key={v.title}>
                  <div className="value-icon">{v.icon}</div>
                  <div>
                    <h4>{v.title}</h4>
                    <p>{v.text}</p>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* ---------- SERVICES ---------- */}
        <section id="services" style={{ background: "var(--bg-soft)" }}>
          <div className="container">
            <Reveal>
              <span className="eyebrow">השירותים שלנו</span>
              <h2 className="section-title">חוויה שמתאימה את עצמה אליכם</h2>
              <p className="section-intro">
                בין אם תעדיפו אירוח בדירה פרטית או הגעה עד אליכם — תקבלו חוויה
                מוקפדת, אלגנטית ודיסקרטית, עם ליווי אישי לאורך כל הדרך.
              </p>
            </Reveal>
            <div className="cards">
              {services.map((s, i) => (
                <Reveal className="card" key={s.title} delay={i * 110}>
                  <span className="tag">{s.tag}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <ul>
                    {s.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- EXPERIENCE ---------- */}
        <section id="experience">
          <div className="container">
            <Reveal>
              <span className="eyebrow">איך זה עובד</span>
              <h2 className="section-title">החוויה, צעד אחר צעד</h2>
              <p className="section-intro">
                תהליך פשוט, נעים ודיסקרטי — כדי שתוכלו פשוט ליהנות.
              </p>
            </Reveal>
            <div className="steps">
              {steps.map((s, i) => (
                <Reveal className="step" key={s.n} delay={i * 90}>
                  <div className="n">{s.n}</div>
                  <h4>{s.title}</h4>
                  <p>{s.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- TEAM ---------- */}
        <section id="team" style={{ background: "var(--bg-soft)" }}>
          <div className="container about-grid">
            <Reveal className="about-frame" delay={120}>
              <div className="value-row">
                <div className="value-icon">💎</div>
                <div>
                  <h4>נבחרות בקפידה</h4>
                  <p>צוות מוקפד, מנוסה ובעל גישה שירותית גבוהה.</p>
                </div>
              </div>
              <div className="value-row">
                <div className="value-icon">✧</div>
                <div>
                  <h4>ניסיון ומקצועיות</h4>
                  <p>יכולת להתאים את החוויה לצרכים של כל אורח.</p>
                </div>
              </div>
              <div className="value-row">
                <div className="value-icon">♦</div>
                <div>
                  <h4>יחס אלגנטי ומכבד</h4>
                  <p>אווירה נעימה, רגועה ומכבדת לכל אורך הדרך.</p>
                </div>
              </div>
            </Reveal>
            <Reveal className="about-text" delay={60}>
              <span className="eyebrow">הצוות שלנו</span>
              <h2 className="section-title">
                ליווי <span className="gold-text">מוקפד</span> ומקצועי
              </h2>
              <p>
                הצוות שלנו נבחר בקפידה רבה — עם ניסיון, גישה שירותית גבוהה
                ויכולת להתאים את החוויה לצרכים האישיים של כל לקוח.
              </p>
              <p>
                אנו מקפידים על סטנדרטים גבוהים, אמינות ודיסקרטיות, כדי להעניק
                חוויה אלגנטית שתשאיר אתכם רגועים ומפונקים.
              </p>
            </Reveal>
          </div>
        </section>

        {/* ---------- CTA ---------- */}
        <section className="cta-band">
          <div className="container">
            <Reveal className="cta-inner">
              <span className="eyebrow" style={{ marginBottom: 14 }}>
                מוכנים לחוויה?
              </span>
              <h2>רגע של רוגע, איזון והתחדשות מחכה לכם</h2>
              <p>
                צרו קשר עכשיו לתיאום דיסקרטי — ונדאג לכל השאר ביחס אישי
                ובמקצועיות מלאה.
              </p>
              <a href="#contact" className="btn btn-primary">
                לתיאום דיסקרטי ⬅
              </a>
            </Reveal>
          </div>
        </section>

        {/* ---------- CONTACT ---------- */}
        <section id="contact">
          <div className="container">
            <Reveal>
              <span className="eyebrow">יצירת קשר</span>
              <h2 className="section-title">בואו נתאם — בדיסקרטיות מלאה</h2>
              <p className="section-intro">
                השאירו פרטים ונחזור אליכם בהקדם, או צרו קשר ישיר בערוץ הנוח לכם.
              </p>
            </Reveal>
            <div className="contact-grid">
              <Reveal>
                <div className="contact-card">
                  <div className="ic">📞</div>
                  <div>
                    <h4>שיחה טלפונית</h4>
                    <p>זמינים לתיאום ולכל שאלה — בדיסקרטיות מלאה.</p>
                  </div>
                </div>
                <div className="contact-card">
                  <div className="ic">💬</div>
                  <div>
                    <h4>הודעה / וואטסאפ</h4>
                    <p>מעדיפים בכתב? שלחו הודעה ונחזור אליכם במהירות.</p>
                  </div>
                </div>
                <div className="contact-card">
                  <div className="ic">🕊️</div>
                  <div>
                    <h4>פרטיות מובטחת</h4>
                    <p>הפרטים שלכם נשמרים אצלנו בלבד — תמיד.</p>
                  </div>
                </div>
                <div className="contact-card">
                  <div className="ic">⏰</div>
                  <div>
                    <h4>זמינות גמישה</h4>
                    <p>תיאום נוח שמתאים ללוח הזמנים שלכם.</p>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* ---------- FOOTER ---------- */}
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <div className="brand">
                LU<span>X</span>E
              </div>
              <p>
                חוויית אירוח יוקרתית, פרטית ודיסקרטית — עם דגש על איכות, שירות
                אישי וסטנדרטים מוקפדים.
              </p>
            </div>
            <ul className="footer-links">
              <li><a href="#about">אודות</a></li>
              <li><a href="#services">השירותים</a></li>
              <li><a href="#experience">החוויה</a></li>
              <li><a href="#contact">יצירת קשר</a></li>
            </ul>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} LUXE · כל הזכויות שמורות.</span>
            <span className="age-note">
              הכניסה לבני 18+ בלבד · השירות מיועד למבוגרים בלבד
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
