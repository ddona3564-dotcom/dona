export default function Nav() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#top" className="brand">
          LU<span>X</span>E
        </a>
        <nav>
          <ul className="nav-links">
            <li><a href="#about">אודות</a></li>
            <li><a href="#services">השירותים</a></li>
            <li><a href="#girls">הנערות</a></li>
            <li><a href="#experience">החוויה</a></li>
            <li><a href="#contact">יצירת קשר</a></li>
          </ul>
        </nav>
        <a href="#contact" className="btn btn-primary nav-cta">
          לתיאום דיסקרטי
        </a>
      </div>
    </header>
  );
}
