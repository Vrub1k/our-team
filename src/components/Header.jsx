function Header() {
  return (
    <header className="header">
      <div className="container">
        <a href="#home" className="logo">
          OUR<span>TEAM</span>
        </a>

        <nav className="navigation">
          <a href="#home">Головна</a>
          <a href="#team">Наша команда</a>
          <a href="#about">Про нас</a>
          <a href="#team-meeting">Наша зустріч</a>
          <a href="#contacts">Контакти</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
