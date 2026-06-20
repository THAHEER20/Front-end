import "../index.css";

function Nav() {
  return (
    <header className="nav">
      <div className="container">
        <div className="brand">MERN Bootcamp</div>
        <nav className="nav-links">
          <a href="#">Home</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
export default Nav;
