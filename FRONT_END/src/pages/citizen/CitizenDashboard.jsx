import { useEffect, useState } from 'react';
import http from '../../api/http';
import { useAuth } from '../../context/AuthContext';

function CitizenDashboard() {
  const { userId } = useAuth();
  const [user, setUser] = useState(null);
  const [license, setLicense] = useState(null);
  const [vehicles, setVehicles] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;
    const load = async () => {
      try {
        const [userRes, licRes, apptRes] = await Promise.allSettled([
          http.get(`/api/users/${userId}`),
          http.get(`/api/license/user/${userId}/latest`),
          http.get(`/api/appointments/user/${userId}`)
        ]);

        if (userRes.status === 'fulfilled') {
          const userData = userRes.value.data.data || userRes.value.data;
          setUser(userData);
        }
        if (licRes.status === 'fulfilled') {
          setLicense(licRes.value.data);
        }
        if (apptRes.status === 'fulfilled') {
          setAppointments(apptRes.value.data || []);
        }
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [userId]);

  useEffect(() => {
    const loadVehicles = async () => {
      try {
        const res = await http.get('/api/vehicle/all');
        const list = res.data || [];
        setVehicles(list.filter((v) => v.userId === userId));
      } catch (error) {
        console.error('Failed to load vehicles:', error);
      }
    };
    if (userId) loadVehicles();
  }, [userId]);

  if (loading) {
    return <div className="card">Loading dashboard…</div>;
  }

  const pendingVehicles = vehicles.filter((v) => v.status === 'Pending').length;
  const approvedVehicles = vehicles.filter((v) => v.status === 'Approved').length;

  return (
    <div className="container-fluid px-4 py-3">
      {/* Welcome Header */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card welcome-card dashboard-gradient">
            <div className="card-body text-white py-4">
              <div className="row align-items-center">
                <div className="col-md-8">
                  <h2 className="mb-2 fw-bold">Welcome back, {user?.name || user?.username || 'User'}! 👋</h2>
                  <p className="mb-0 opacity-75">Manage your RTO services and track applications from your personalized dashboard</p>
                </div>
                <div className="col-md-4 text-md-end">
                  <div className="bg-white bg-opacity-20 rounded-3 p-3">
                    <div className="row text-white">
                      <div className="col-6">
                        <small className="d-block opacity-75">User ID</small>
                        <strong className="small">{userId}</strong>
                      </div>
                      <div className="col-6">
                        <small className="d-block opacity-75">Member Since</small>
                        <strong className="small">{new Date().getFullYear()}</strong>
                      </div>
                    </div>
                    <div className="mt-2 pt-2 border-top border-white border-opacity-25">
                      <small className="opacity-75">Status: </small>
                      <span className="badge bg-success bg-opacity-75">Active</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row mb-4">
        <div className="col-lg-3 col-md-6 mb-3">
          <div className="card stat-card dashboard-card h-100">
            <div className="card-body text-center">
              <div className="rounded-circle bg-primary bg-opacity-10 d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '60px', height: '60px' }}>
                <i className="fas fa-car text-primary fs-4"></i>
              </div>
              <h3 className="fw-bold text-primary mb-1">{vehicles.length}</h3>
              <p className="text-muted mb-0">Total Vehicles</p>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-md-6 mb-3">
          <div className="card stat-card dashboard-card h-100">
            <div className="card-body text-center">
              <div className="rounded-circle bg-warning bg-opacity-10 d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '60px', height: '60px' }}>
                <i className="fas fa-clock text-warning fs-4"></i>
              </div>
              <h3 className="fw-bold text-warning mb-1">{pendingVehicles}</h3>
              <p className="text-muted mb-0">Pending Applications</p>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-md-6 mb-3">
          <div className="card stat-card dashboard-card h-100">
            <div className="card-body text-center">
              <div className="rounded-circle bg-success bg-opacity-10 d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '60px', height: '60px' }}>
                <i className="fas fa-check-circle text-success fs-4"></i>
              </div>
              <h3 className="fw-bold text-success mb-1">{approvedVehicles}</h3>
              <p className="text-muted mb-0">Approved Vehicles</p>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-md-6 mb-3">
          <div className="card stat-card dashboard-card h-100">
            <div className="card-body text-center">
              <div className="rounded-circle bg-info bg-opacity-10 d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '60px', height: '60px' }}>
                <i className="fas fa-calendar-alt text-info fs-4"></i>
              </div>
              <h3 className="fw-bold text-info mb-1">{appointments.length}</h3>
              <p className="text-muted mb-0">Appointments</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="row">
        {/* Profile Section */}
        <div className="col-lg-4 mb-4">
          <div className="card profile-card dashboard-card h-100">
            <div className="card-header bg-white border-0 pb-0">
              <h5 className="fw-bold mb-0"><i className="fas fa-user-circle me-2 text-primary"></i>Profile Information</h5>
            </div>
            <div className="card-body">
              <div className="text-center mb-4">
                <div className="position-relative d-inline-block mb-3">
                  <div className="rounded-circle bg-primary bg-opacity-10 d-inline-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
                    <i className="fas fa-user text-primary fs-2"></i>
                  </div>
                  <div className="position-absolute bottom-0 end-0 bg-success rounded-circle d-flex align-items-center justify-content-center" style={{ width: '24px', height: '24px' }}>
                    <i className="fas fa-check text-white" style={{ fontSize: '10px' }}></i>
                  </div>
                </div>
                <h5 className="fw-bold mb-1">{user?.name || user?.username || 'User'}</h5>
                <p className="text-muted mb-3">{user?.email || 'user@example.com'}</p>
              </div>
              
              <div className="row text-start">
                <div className="col-12 mb-3">
                  <div className="info-item d-flex align-items-center">
                    <div className="rounded-circle bg-primary bg-opacity-10 d-flex align-items-center justify-content-center me-3" style={{ width: '40px', height: '40px' }}>
                      <i className="fas fa-envelope text-primary"></i>
                    </div>
                    <div className="flex-grow-1">
                      <small className="text-muted d-block">Email Address</small>
                      <span className="fw-medium">{user?.email || 'user@example.com'}</span>
                    </div>
                  </div>
                </div>
                <div className="col-12 mb-3">
                  <div className="info-item d-flex align-items-center">
                    <div className="rounded-circle bg-success bg-opacity-10 d-flex align-items-center justify-content-center me-3" style={{ width: '40px', height: '40px' }}>
                      <i className="fas fa-phone text-success"></i>
                    </div>
                    <div className="flex-grow-1">
                      <small className="text-muted d-block">Mobile Number</small>
                      <span className="fw-medium">{user?.mobile || '+91 XXXXXXXXXX'}</span>
                    </div>
                  </div>
                </div>
                <div className="col-12 mb-3">
                  <div className="info-item d-flex align-items-center">
                    <div className="rounded-circle bg-info bg-opacity-10 d-flex align-items-center justify-content-center me-3" style={{ width: '40px', height: '40px' }}>
                      <i className="fas fa-id-badge text-info"></i>
                    </div>
                    <div className="flex-grow-1">
                      <small className="text-muted d-block">Account Type</small>
                      <span className="badge bg-success">Verified Citizen</span>
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <div className="info-item d-flex align-items-center">
                    <div className="rounded-circle bg-warning bg-opacity-10 d-flex align-items-center justify-content-center me-3" style={{ width: '40px', height: '40px' }}>
                      <i className="fas fa-calendar text-warning"></i>
                    </div>
                    <div className="flex-grow-1">
                      <small className="text-muted d-block">Member Since</small>
                      <span className="fw-medium">{new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Applications & Services */}
        <div className="col-lg-8">
          <div className="row">
            {/* License Status */}
            <div className="col-md-6 mb-4">
              <div className="card dashboard-card h-100">
                <div className="card-header bg-white border-0 pb-0">
                  <h5 className="fw-bold mb-0"><i className="fas fa-id-card me-2 text-success"></i>Driving License</h5>
                </div>
                <div className="card-body">
                  {license ? (
                    <div>
                      <div className="mb-3 p-3 bg-light rounded-3">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <span className="text-muted">Type</span>
                          <span className="fw-bold">{license.applicationType}</span>
                        </div>
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <span className="text-muted">Status</span>
                          <span className={`badge ${license.status === 'Approved' ? 'bg-success' : license.status === 'Pending' ? 'bg-warning' : 'bg-secondary'}`}>
                            {license.status}
                          </span>
                        </div>
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <span className="text-muted">Test Result</span>
                          <span className="badge bg-info">{license.testResult || 'N/A'}</span>
                        </div>
                        <div className="d-flex justify-content-between align-items-center">
                          <span className="text-muted">Payment</span>
                          <span className={`badge ${license.paymentStatus ? 'bg-success' : 'bg-warning'}`}>
                            {license.paymentStatus ? 'Paid' : 'Pending'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-4">
                      <i className="fas fa-id-card text-muted fs-1 mb-3"></i>
                      <p className="text-muted">No license application found</p>
                      <button className="btn btn-outline-primary btn-sm">Apply for License</button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Vehicle Applications */}
            <div className="col-md-6 mb-4">
              <div className="card dashboard-card h-100">
                <div className="card-header bg-white border-0 pb-0">
                  <h5 className="fw-bold mb-0"><i className="fas fa-car me-2 text-primary"></i>Recent Vehicles</h5>
                </div>
                <div className="card-body">
                  {vehicles.length > 0 ? (
                    <div>
                      {vehicles.slice(0, 3).map((v, index) => (
                        <div key={v.appId} className={`vehicle-item d-flex align-items-center ${index < 2 ? 'mb-2' : ''}`}>
                          <div className="rounded-circle bg-primary bg-opacity-10 d-flex align-items-center justify-content-center me-3" style={{ width: '40px', height: '40px' }}>
                            <i className="fas fa-car text-primary"></i>
                          </div>
                          <div className="flex-grow-1">
                            <div className="fw-medium">{v.brand} {v.model}</div>
                            <small className="text-muted">{v.vehicleType}</small>
                          </div>
                          <span className={`badge ${v.status === 'Approved' ? 'bg-success' : v.status === 'Pending' ? 'bg-warning' : 'bg-secondary'}`}>
                            {v.status}
                          </span>
                        </div>
                      ))}
                      {vehicles.length > 3 && (
                        <div className="text-center mt-3">
                          <small className="text-muted">+{vehicles.length - 3} more vehicles</small>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-center py-4">
                      <i className="fas fa-car text-muted fs-1 mb-3"></i>
                      <p className="text-muted">No vehicles registered</p>
                      <button className="btn btn-outline-primary btn-sm">Register Vehicle</button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Appointments */}
            <div className="col-12">
              <div className="card dashboard-card">
                <div className="card-header bg-white border-0 pb-0">
                  <h5 className="fw-bold mb-0"><i className="fas fa-calendar-check me-2 text-info"></i>Upcoming Appointments</h5>
                </div>
                <div className="card-body">
                  {appointments.length > 0 ? (
                    <div className="row">
                      {appointments.slice(0, 3).map((a, index) => (
                        <div key={a.id} className="col-md-4 mb-3">
                          <div className="appointment-card">
                            <div className="d-flex align-items-center mb-2">
                              <i className="fas fa-calendar text-info me-2"></i>
                              <span className="fw-medium">{a.serviceType}</span>
                            </div>
                            <div className="text-muted small">
                              <div><i className="fas fa-clock me-1"></i>{a.appointmentDate}</div>
                              <div><i className="fas fa-time me-1"></i>{a.timeSlot}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-4">
                      <i className="fas fa-calendar-alt text-muted fs-1 mb-3"></i>
                      <p className="text-muted">No upcoming appointments</p>
                      <button className="btn btn-outline-info btn-sm">Book Appointment</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CitizenDashboard;