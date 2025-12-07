import { useEffect, useState } from "react";
import http from "../../api/http";
import { useAuth } from "../../context/AuthContext";

function LicenseApplication() {
  const { userId } = useAuth();
  const [form, setForm] = useState({
    applicationType: "",
  });

  const [documents, setDocuments] = useState({
    Aadhaar: null,
    RC: null,
    Insurance: null,
  });

  const [uploadedDocs, setUploadedDocs] = useState([]);

  const [licenses, setLicenses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [listLoading, setListLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch user's license applications
  const fetchLicenses = async () => {
    if (!userId) return;
    try {
      setListLoading(true);
      setError("");

      const res = await http.get(`/api/license/user/${userId}`);
      setLicenses(res.data || []);
    } catch (err) {
      console.error(err);
      setError("⚠ Unable to load license applications.");
    } finally {
      setListLoading(false);
    }
  };

  useEffect(() => {
    fetchLicenses();
  }, [userId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (files[0]) {
      setDocuments((prev) => ({
        ...prev,
        [name]: files[0],
      }));
    }
  };

  // Upload documents after license application is created
  const uploadDocuments = async (appId) => {
    const uploadPromises = [];
    
    Object.entries(documents).forEach(([docType, file]) => {
      if (file) {
        // Create FormData for file upload
        const formData = new FormData();
        formData.append('file', file);
        formData.append('docType', docType);
        formData.append('appId', appId);
        
        // For now, we'll simulate file upload by creating a document record
        const uploadPromise = http.post(`/api/documents/upload/${appId}`, {
          docType: docType,
          filePath: `uploads/${appId}/${docType}_${file.name}`
        });
        
        uploadPromises.push(uploadPromise);
      }
    });
    
    if (uploadPromises.length > 0) {
      await Promise.all(uploadPromises);
    }
  };

  // Submit license application
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const payload = {
        userId: userId,
        applicationType: form.applicationType,
      };

      const response = await http.post("/api/license/apply", payload);
      const licenseId = response.data.id;

      // Upload documents if any are selected
      if (licenseId && Object.values(documents).some(doc => doc !== null)) {
        try {
          await uploadDocuments(licenseId);
          setSuccess("✅ License application and documents submitted successfully!");
        } catch (docError) {
          setSuccess("✅ License application submitted! Some documents failed to upload.");
          console.error("Document upload error:", docError);
        }
      } else {
        setSuccess("✅ License application submitted successfully!");
      }

      // Reset form and documents
      setForm({
        applicationType: "",
      });
      setDocuments({
        Aadhaar: null,
        RC: null,
        Insurance: null,
      });

      fetchLicenses();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          err.message ||
          "License application failed"
      );
    } finally {
      setLoading(false);
    }
  };

  // Update payment status
  const handlePayment = async (licenseId) => {
    try {
      await http.put(`/api/license/payment/update/${userId}`);
      setSuccess("✅ Payment updated successfully!");
      fetchLicenses();
    } catch (err) {
      setError("Payment update failed");
    }
  };

  // Fetch documents for a specific application
  const fetchDocuments = async (appId) => {
    try {
      const res = await http.get(`/api/documents/app/${appId}`);
      return res.data || [];
    } catch (err) {
      console.error("Error fetching documents:", err);
      return [];
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "PENDING":
        return "bg-warning text-dark";
      case "APPROVED":
        return "bg-success";
      case "REJECTED":
        return "bg-danger";
      case "PAYMENT_DONE":
        return "bg-info text-dark";
      default:
        return "bg-secondary";
    }
  };

  const getTestResultBadgeClass = (result) => {
    switch (result) {
      case "PASS":
        return "bg-success";
      case "FAIL":
        return "bg-danger";
      case "NOT_TAKEN":
        return "bg-secondary";
      default:
        return "bg-light text-dark";
    }
  };

  return (
    <div className="container mt-4">
      {/* Title */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="fw-bold mb-0">Driving License Application 🪪</h2>
        <small className="text-muted">
          Apply for new license or renewal online.
        </small>
      </div>

      {/* Application Form */}
      <div className="card shadow-sm mb-4 border-primary">
        <div className="card-body">
          <h5 className="card-title mb-3 fw-bold text-primary">Apply for License</h5>

          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Application Type</label>
                <select
                  name="applicationType"
                  className="form-select border-primary"
                  value={form.applicationType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Type</option>
                  <option value="NEW">New License 🆕</option>
                  <option value="RENEWAL">License Renewal 🔄</option>
                </select>
              </div>
            </div>

            {/* Document Upload Section */}
            <div className="mt-4">
              <h6 className="fw-bold text-primary mb-3">📄 Required Documents</h6>
              <div className="row g-3">
                <div className="col-md-4">
                  <label className="form-label">Aadhaar Card</label>
                  <input
                    type="file"
                    name="Aadhaar"
                    className="form-control border-primary"
                    onChange={handleFileChange}
                    accept=".pdf,.jpg,.jpeg,.png"
                  />
                  <small className="text-muted">PDF, JPG, PNG (Max 5MB)</small>
                </div>

                <div className="col-md-4">
                  <label className="form-label">RC (Registration Certificate)</label>
                  <input
                    type="file"
                    name="RC"
                    className="form-control border-primary"
                    onChange={handleFileChange}
                    accept=".pdf,.jpg,.jpeg,.png"
                  />
                  <small className="text-muted">PDF, JPG, PNG (Max 5MB)</small>
                </div>

                <div className="col-md-4">
                  <label className="form-label">Insurance Certificate</label>
                  <input
                    type="file"
                    name="Insurance"
                    className="form-control border-primary"
                    onChange={handleFileChange}
                    accept=".pdf,.jpg,.jpeg,.png"
                  />
                  <small className="text-muted">PDF, JPG, PNG (Max 5MB)</small>
                </div>
              </div>

              {/* Document Status Display */}
              {Object.entries(documents).some(([_, file]) => file !== null) && (
                <div className="mt-3">
                  <h6 className="text-success">Selected Documents:</h6>
                  <ul className="list-unstyled">
                    {Object.entries(documents).map(([docType, file]) => 
                      file && (
                        <li key={docType} className="text-success">
                          ✓ {docType}: {file.name}
                        </li>
                      )
                    )}
                  </ul>
                </div>
              )}
            </div>

            {error && <div className="alert alert-danger mt-3">{error}</div>}
            {success && <div className="alert alert-success mt-3">{success}</div>}

            <div className="mt-3 d-flex justify-content-end gap-2">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => {
                  setForm({ applicationType: "" });
                  setDocuments({ Aadhaar: null, RC: null, Insurance: null });
                  // Clear file inputs
                  const fileInputs = document.querySelectorAll('input[type="file"]');
                  fileInputs.forEach(input => input.value = '');
                }}
              >
                Reset
              </button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? "Submitting..." : "Submit Application"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* License Applications List */}
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="card-title fw-bold">My License Applications</h5>

          {listLoading && <p className="text-muted">Loading...</p>}

          {licenses.length === 0 && !listLoading && (
            <p className="text-muted">No applications found.</p>
          )}

          {licenses.length > 0 && (
            <div className="table-responsive mt-3">
              <table className="table table-bordered table-striped">
                <thead className="table-primary">
                  <tr>
                    <th>#</th>
                    <th>Application ID</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Test Result</th>
                    <th>Payment</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {licenses.map((license, i) => (
                    <tr key={license.id}>
                      <td>{i + 1}</td>
                      <td>#{license.id}</td>
                      <td>
                        <span className="badge bg-light text-dark">
                          {license.applicationType}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${getStatusBadgeClass(license.status)}`}>
                          {license.status}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${getTestResultBadgeClass(license.testResult)}`}>
                          {license.testResult || "NOT_TAKEN"}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${license.paymentStatus ? "bg-success" : "bg-warning text-dark"}`}>
                          {license.paymentStatus ? "Paid" : "Pending"}
                        </span>
                      </td>
                      <td>
                        {license.status === "APPROVED" && !license.paymentStatus && (
                          <button
                            className="btn btn-sm btn-success me-2"
                            onClick={() => handlePayment(license.id)}
                          >
                            Pay Now
                          </button>
                        )}
                        {license.status === "PAYMENT_DONE" && (
                          <span className="text-success fw-bold">✅ Complete</span>
                        )}
                        <button
                          className="btn btn-sm btn-outline-info"
                          onClick={async () => {
                            const docs = await fetchDocuments(license.id);
                            alert(`Documents: ${docs.length > 0 ? docs.map(d => d.docType).join(', ') : 'No documents uploaded'}`);
                          }}
                        >
                          View Docs
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default LicenseApplication;