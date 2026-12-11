import { useAuth } from "../auth/AuthContext";
import { Link } from "react-router-dom";
import { GroupLink } from "./GroupLink";

export function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="navbar-left">
        <Link className="navbar-brand" to="/clients">
          Client Manager
        </Link>
        <nav className="navbar-links">
          <Link to="/clients" className="nav-link">
            Clients
          </Link>
          <GroupLink to="/clients/create" group="create">
            Create Client
          </GroupLink>
        </nav>
      </div>
      <div className="navbar-right">
        { user && <span className = "navbar-user">Hi, { user.username }</span> }
        <button type = "button" className="btn-logout" onClick = { () => logout() }>Logout</button>
      </div>
    </header>
  );
}
