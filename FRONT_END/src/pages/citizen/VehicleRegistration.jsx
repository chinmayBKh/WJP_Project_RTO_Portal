// src/pages/citizen/VehicleRegistration.jsx

import { useEffect, useState } from "react";
import http from "../../api/http";

function VehicleRegistration() {
  const [form, setForm] = useState({
    registrationNumber: "",
    ownerName: "",
    vehicleType: "",
    manufacturer: "",
    model: "",
    chassisNumber: "",
    engineNumber: "",
    fuelType: "",
    color: "",
    registrationDate: "",
    aadhaar: "",
    address: "",
  });

  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [listLoading, setListLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  /** ------------------------------------------
   *   Fetch Vehicle Applications
   *   Backend Endpoint: GET /api/vehicle/all
   *   Then filter based on logged-in user
   * ------------------------------------------ */
  const fetchVehicles = async () => {
    try {
      setListLoading(true);
      setError("");

      const res = await http.get("/api/vehicle/all");

      // backend may return list directly or wrapped in data
      const data = res.data?.data || res.data || [];

      // Filter only logged-in user's applications
      const auth = JSON.parse(localStorage.getItem("rto_auth"));
      const filtered = data.filter((v) => v?.userId === auth?.userId);

      setVehicles(filtered);
    } catch (err) {
      console.error(err);
      setError("⚠ Unable to load vehicle applications.");
    } finally {
      setListLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /** ------------------------------------------
   *  Submit Application
   *  Backend Endpoint: POST /api/vehicle/apply
   * ------------------------------------------ */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const payload = {
        ownerName: form.ownerName,
        vehicleType: form.vehicleType,
        brand: form.manufacturer,
        model: form.model,
        engineNo: form.engineNumber,
        chassisNo: form.chassisNumber,
        aadhaar: form.aadhaar,
        address: form.address
      };

      await http.post("/api/vehicle/apply", payload);

      setSuccess("✅ Vehicle registered successfully!");

      // Reset form
      setForm({
        registrationNumber: "",
        ownerName: "",
        vehicleType: "",
        manufacturer: "",
        model: "",
        chassisNumber: "",
        engineNumber: "",
        fuelType: "",
        color: "",
        registrationDate: "",
        aadhaar: "",
        address: "",
      });

      fetchVehicles();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          err.message ||
          "Vehicle registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      {/* Title */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="fw-bold mb-0">Vehicle Registration 🚗</h2>
        <small className="text-muted">
          Apply and track your vehicle registration online.
        </small>
      </div>

      {/* Registration Form */}
      <div className="card shadow-sm mb-4 border-primary">
        <div className="card-body">
          <h5 className="card-title mb-3 fw-bold text-primary">Apply for Registration</h5>

          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-4">
                <label className="form-label">Registration Number</label>
                <input
                  type="text"
                  name="registrationNumber"
                  className="form-control border-primary"
                  value={form.registrationNumber}
                  onChange={handleChange}
                  placeholder="MH12 AB 1234"
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Owner Name</label>
                <input
                  type="text"
                  name="ownerName"
                  className="form-control border-primary"
                  value={form.ownerName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Vehicle Type</label>
                <select
                  name="vehicleType"
                  className="form-select border-primary"
                  value={form.vehicleType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Type</option>
                  <option value="TWO_WHEELER">Two Wheeler 🛵</option>
                  <option value="FOUR_WHEELER">Four Wheeler 🚙</option>
                  <option value="COMMERCIAL">Commercial 🚛</option>
                  <option value="HEAVY">Heavy Vehicle 🏗</option>
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label">Manufacturer</label>
                <input
                  type="text"
                  name="manufacturer"
                  className="form-control border-primary"
                  value={form.manufacturer}
                  onChange={handleChange}
                  placeholder="Tata, Honda, etc."
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Model</label>
                <input
                  type="text"
                  name="model"
                  className="form-control border-primary"
                  value={form.model}
                  onChange={handleChange}
                  placeholder="Altroz, Activa..."
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Fuel Type</label>
                <select
                  name="fuelType"
                  className="form-select border-primary"
                  value={form.fuelType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Fuel</option>
                  <option value="PETROL">Petrol</option>
                  <option value="DIESEL">Diesel</option>
                  <option value="CNG">CNG</option>
                  <option value="ELECTRIC">Electric ⚡</option>
                  <option value="HYBRID">Hybrid</option>
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label">Chassis Number</label>
                <input
                  type="text"
                  name="chassisNumber"
                  className="form-control border-primary"
                  value={form.chassisNumber}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Engine Number</label>
                <input
                  type="text"
                  name="engineNumber"
                  className="form-control border-primary"
                  value={form.engineNumber}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Color</label>
                <input
                  type="text"
                  name="color"
                  className="form-control border-primary"
                  value={form.color}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Registration Date</label>
                <input
                  type="date"
                  name="registrationDate"
                  className="form-control border-primary"
                  value={form.registrationDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Aadhaar Number</label>
                <input
                  type="text"
                  name="aadhaar"
                  className="form-control border-primary"
                  value={form.aadhaar}
                  onChange={handleChange}
                  placeholder="1234 5678 9012"
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Address</label>
                <textarea
                  name="address"
                  className="form-control border-primary"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Complete address"
                  rows="2"
                  required
                />
              </div>
            </div>

            {error && <div className="alert alert-danger mt-3">{error}</div>}
            {success && <div className="alert alert-success mt-3">{success}</div>}

            <div className="mt-3 d-flex justify-content-end gap-2">
              <button type="button" className="btn btn-outline-secondary" onClick={() =>
                setForm({
                  registrationNumber: "",
                  ownerName: "",
                  vehicleType: "",
                  manufacturer: "",
                  model: "",
                  chassisNumber: "",
                  engineNumber: "",
                  fuelType: "",
                  color: "",
                  registrationDate: "",
                  aadhaar: "",
                  address: "",
                })
              }>
                Reset
              </button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? "Submitting..." : "Submit Application"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Vehicle List */}
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="card-title fw-bold">My Registered Vehicles</h5>

          {listLoading && <p className="text-muted">Loading...</p>}

          {vehicles.length === 0 && !listLoading && (
            <p className="text-muted">No applications found.</p>
          )}

          {vehicles.length > 0 && (
            <table className="table table-bordered table-striped mt-3">
              <thead className="table-primary">
                <tr>
                  <th>#</th>
                  <th>Engine No</th>
                  <th>Owner</th>
                  <th>Vehicle</th>
                  <th>Type</th>
                  <th>Chassis No</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {vehicles.map((v, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{v.engineNo}</td>
                    <td>{v.ownerName}</td>
                    <td>{v.brand} {v.model}</td>
                    <td>{v.vehicleType}</td>
                    <td>{v.chassisNo}</td>
                    <td>
                      <span className="badge bg-info text-dark">
                        {v.status || "PENDING"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default VehicleRegistration;
