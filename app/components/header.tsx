export default function Header() {
  return (
    <header className="main-header">
      <nav className="header-inner">

      <a href="/" className="logo">
  <img src="/assets/images/logo.svg" alt="LuxeState Logo" loading="lazy" />
</a>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About Us</a></li>
          <li><a href="#properties">Properties</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <a href="#contact" className="header-btn">
          Enquire Now
        </a>

      </nav>
    </header>
  );
}