import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { role, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 shadow-sm">
      <div className="container-fluid">

        {/* Logo */}
        <Link className="navbar-brand fw-bold" to="/">
          RTO Portal
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav Content */}
        <div className="collapse navbar-collapse" id="navbarNav">

          {/* 🔹 MENU NOW ALIGNED TOWARD RIGHT USING ms-auto */}
          <ul className="navbar-nav ms-auto">

            {isAuthenticated && role === "citizen" && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/citizen">Dashboard</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/citizen/vehicle">Vehicle</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/citizen/license">License</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/citizen/appointments">Appointments</Link>
                </li>
              </>
            )}

            {isAuthenticated && role === "officer" && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/officer">Dashboard</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/officer/applications">Applications</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/officer/licenses">Licenses</Link>
                </li>
              </>
            )}

            {isAuthenticated && role === "admin" && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/admin">Dashboard</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/admin/users">Users</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/admin/officers">Officers</Link>
                </li>
              </>
            )}
          </ul>

          {/* 🔹 BUTTON GROUP — RIGHT SIDE */}
          <div className="d-flex align-items-center ms-3 gap-2">

            {!isAuthenticated && (
              <>
                {/* Login Dropdown */}
                <div className="dropdown">
                  <button className="btn btn-primary dropdown-toggle" data-bs-toggle="dropdown">
                    Login
                  </button>
                  <ul className="dropdown-menu">
                    <li><Link className="dropdown-item" to="/login/user">Citizen Login</Link></li>
                    <li><Link className="dropdown-item" to="/login/officer">Officer Login</Link></li>
                    <li><Link className="dropdown-item" to="/login/admin">Admin Login</Link></li>
                  </ul>
                </div>

                {/* Register Dropdown */}
                <div className="dropdown">
                  <button className="btn btn-primary dropdown-toggle" data-bs-toggle="dropdown">
                    Register
                  </button>
                  <ul className="dropdown-menu">
                    <li><Link className="dropdown-item" to="/register/user">Citizen</Link></li>
                    <li><Link className="dropdown-item" to="/register/officer">Officer</Link></li>
                    <li><Link className="dropdown-item" to="/register/admin">Admin</Link></li>
                  </ul>
                </div>
              </>
            )}

            {isAuthenticated && (
              <button className="btn btn-primary" onClick={handleLogout}>
                Logout
              </button>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
