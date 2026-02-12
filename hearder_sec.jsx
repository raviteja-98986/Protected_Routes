import { Link } from "react-router-dom";

export default function HeaderSec() {
  return (
    <nav className="navbar">
      <div className="logo">MyStore</div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/men">Men</Link></li>
        <li><Link to="/women">Women</Link></li>
        <li><Link to="/kids">Kids</Link></li>
        <li><Link to="/">Back to Home</Link></li>
        <li><Link className="login-btn" to="/logout">LogOut</Link></li>
      </ul>
    </nav>
  );
}
