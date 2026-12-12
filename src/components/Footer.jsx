function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <a href="#home" className="footer-logo">
          OUR<span>TEAM</span>
        </a>

        <nav className="footer-navigation">
          <a href="#home">Головна</a>
          <a href="#team">Наша команда</a>
          <a href="#about">Про нас</a>
          <a href="#contacts">Контакти</a>
          <a href="#team-meeting">Наша зустріч</a>
        </nav>

        <div className="footer-bottom">
          <p>Разом навчаємось, розвиваємось та досягаємо більшого.</p>
          <p>© {new Date().getFullYear()} OUR TEAM. Усі права захищені.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
