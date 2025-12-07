import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Home() {
  const { isAuthenticated, role } = useAuth();

  const dashboardPath =
    role === "citizen" ? "/citizen" :
    role === "officer" ? "/officer" :
    role === "admin" ? "/admin" : "/";

  return (
    <div className="container py-5">

      {/* HEADER SECTION */}
      <div className="text-center mb-4">
        <h1 className="fw-bold display-5" style={{ color: "#0B2239" }}>
          🚦 RTO Management System
        </h1>
        <p className="text-muted fs-5">
          A modern and secure platform for vehicle registration and licensing.
        </p>
      </div>

      {/* CAROUSEL */}
      <div
        id="rtoCarousel"
        className="carousel slide shadow-lg rounded overflow-hidden mb-4"
        data-bs-ride="carousel"
        style={{ maxHeight: "240px" }}
      >
        <div className="carousel-inner">

          {[
            "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1600",
            "https://images.unsplash.com/photo-1593941707874-ef25b8b98a7c?w=1600",
            "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?w=1600"
          ].map((img, index) => (
            <div key={index} className={`carousel-item ${index === 0 ? "active" : ""}`}>
              <img
                src={img}
                className="d-block w-100"
                style={{ height: "240px", objectFit: "cover" }}
              />
            </div>
          ))}
        </div>

        {/* Carousel Controls */}
        <button className="carousel-control-prev" type="button" data-bs-target="#rtoCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>

        <button className="carousel-control-next" type="button" data-bs-target="#rtoCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>

      {/* ACTION BUTTON */}
      <div className="text-center mb-5">
        <Link
          to={isAuthenticated ? dashboardPath : "/login/user"}
          className="btn btn-primary btn-lg shadow px-5 rounded-pill"
        >
          {isAuthenticated ? "Go To Dashboard →" : "Start Your Process →"}
        </Link>
      </div>

      {/* STATISTICS */}
      <div className="row text-center mb-5">
        {[
          { num: "12M+", label: "Registrations Processed" },
          { num: "8.4M", label: "Licenses Issued" },
          { num: "98.2%", label: "Digital Processing Success" }
        ].map((stat, i) => (
          <div key={i} className="col-md-4">
            <div
              className="p-4 rounded-4 shadow-sm"
              style={{ background: "#eaf2ff", border: "1px solid #d4e1ff" }}
            >
              <h2 className="fw-bold" style={{ color: "#0d6efd" }}>{stat.num}</h2>
              <p className="text-muted m-0">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* PARTIAL BLUE BACKGROUND SECTION */}
      <div
        className="rounded-4 shadow-sm p-5 mb-5"
        style={{
          background: "linear-gradient(135deg, #e9f1ff, #f9fbff)",
          border: "1px solid #d6e3ff"
        }}
      >
        <h4 className="fw-semibold text-center mb-4" style={{ color: "#0B2239" }}>
          📌 Application Flow
        </h4>

        <div className="d-flex flex-wrap justify-content-center gap-4">
          {[
            "Apply & Upload Documents",
            "Verification & Assessment",
            "Officer Approval",
            "License / RC Issued Digitally"
          ].map((step, i) => (
            <div
              key={i}
              className="px-4 py-3 rounded-4 text-center step-card"
              style={{
                background: "#ffffff",
                border: "1px solid #d6e3ff",
                width: "220px"
              }}
            >
              <strong className="text-primary">Step {i + 1}</strong>
              <p className="text-muted small mb-0">{step}</p>
            </div>
          ))}
        </div>
      </div>

      {/* SERVICE CARDS */}
      <div className="row g-4 mb-5">
        {[
          { title: "🚘 Vehicle Registration", desc: "Ownership transfer, duplicate RC, and new vehicle registration services." },
          { title: "🪪 License Services", desc: "Apply for learner’s license, renew, upgrade or re-issue lost licenses." },
          { title: "📅 Appointment Booking", desc: "Schedule your driving tests or verification appointments online." },
        ].map((svc, i) => (
          <div key={i} className="col-md-4">
            <div
              className="p-4 shadow-lg h-100 service-card border-0"
              style={{
                borderRadius: "18px",
                background: "#ffffff",
                border: "1px solid #d6e3ff"
              }}
            >
              <h5 className="fw-bold mb-2">{svc.title}</h5>
              <p className="text-muted">{svc.desc}</p>
              {!isAuthenticated && (
                <Link className="btn btn-outline-primary btn-sm rounded-pill" to="/login/user">
                  Learn More →
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* FOOTER */}
      <p className="text-center text-muted mt-5">
        © {new Date().getFullYear()} Ministry of Transport • Government RTO Digital Platform
      </p>
    </div>
  );
}

export default Home;
