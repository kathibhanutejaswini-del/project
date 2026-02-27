export default function Navbar({ onNavClick }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-title">CommunEXE</div>
        <div className="navbar-links">
          <button className="nav-btn" onClick={() => onNavClick("library")}>
            Library
          </button>
          <button className="nav-btn" onClick={() => onNavClick("profile")}>
            Profile
          </button>
          <button className="nav-btn create-btn" onClick={() => onNavClick("create")}>
            Create
          </button>
        </div>
      </div>
    </nav>
  );
}
