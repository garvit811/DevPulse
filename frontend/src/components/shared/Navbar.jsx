export default function Navbar({ auth, onLogout }) {
  return (
    <header className="navbar">
      <div>
        <p className="wordmark">DevPulse</p>
      </div>
      <div className="nav-user">
        <span>{auth.userName}</span>
        <span>{auth.teamName}</span>
        <button type="button" onClick={onLogout}>
          Log out
        </button>
      </div>
    </header>
  );
}
