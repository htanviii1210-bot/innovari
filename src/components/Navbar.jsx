import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        INNOVARI
      </div>

      <ul className="nav-links">
        <li>Home</li>
        <li>About</li>
        <li>Events</li>
        <li>Team</li>
        <li>Gallery</li>
        <li>Contact</li>
      </ul>

    </nav>
  );
}

export default Navbar;