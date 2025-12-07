import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';
import RoleRoute from './routes/RoleRoute';
import Home from './pages/Home';
import Login from './pages/auth/Login';
import RegisterCitizen from './pages/auth/RegisterCitizen';
import RegisterOfficer from './pages/auth/RegisterOfficer';
import RegisterAdmin from './pages/auth/RegisterAdmin';
import CitizenDashboard from './pages/citizen/CitizenDashboard';
import OfficerDashboard from './pages/officer/OfficerDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import CitizenProfile from './pages/citizen/CitizenProfile';
import VehicleApply from './pages/citizen/VehicleApply';
import VehicleList from './pages/citizen/VehicleList';
import LicenseApply from './pages/citizen/LicenseApply';
import LicenseList from './pages/citizen/LicenseList';
import LicenseApplication from './pages/citizen/LicenseApplication';
import AppointmentPage from './pages/citizen/AppointmentPage';
import DocumentsPage from './pages/citizen/DocumentsPage';
import OfficerApplications from './pages/officer/OfficerApplications';
import OfficerLicenseManagement from './pages/officer/OfficerLicenseManagement';
import AdminUsers from './pages/admin/AdminUsers';
import AdminOfficers from './pages/admin/AdminOfficers';
import Layout from './components/Layout';
import VehicleRegistration from "./pages/citizen/VehicleRegistration";


function App() {
  const { role } = useAuth();

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Auth routes */}
        <Route path="/login/:roleType" element={<Login />} />
        <Route path="/register/user" element={<RegisterCitizen />} />
        <Route path="/register/officer" element={<RegisterOfficer />} />
        <Route path="/register/admin" element={<RegisterAdmin />} />

        {/* Citizen */}
        <Route
          path="/citizen"
          element={
            <ProtectedRoute>
              <RoleRoute allowed={['citizen']}>
                <CitizenDashboard />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/citizen/profile"
          element={
            <ProtectedRoute>
              <RoleRoute allowed={['citizen']}>
                <CitizenProfile />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route path="/citizen/vehicle" element={<VehicleRegistration />} />
        <Route
          path="/citizen/vehicle/apply"
          element={
            <ProtectedRoute>
              <RoleRoute allowed={['citizen']}>
                <VehicleApply />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/citizen/vehicle"
          element={
            <ProtectedRoute>
              <RoleRoute allowed={['citizen']}>
                <VehicleList />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/citizen/license/apply"
          element={
            <ProtectedRoute>
              <RoleRoute allowed={['citizen']}>
                <LicenseApply />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/citizen/license"
          element={
            <ProtectedRoute>
              <RoleRoute allowed={['citizen']}>
                <LicenseApplication />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/citizen/appointments"
          element={
            <ProtectedRoute>
              <RoleRoute allowed={['citizen']}>
                <AppointmentPage />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/citizen/documents"
          element={
            <ProtectedRoute>
              <RoleRoute allowed={['citizen']}>
                <DocumentsPage />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        {/* Officer */}
        <Route
          path="/officer"
          element={
            <ProtectedRoute>
              <RoleRoute allowed={['officer']}>
                <OfficerDashboard />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/officer/applications"
          element={
            <ProtectedRoute>
              <RoleRoute allowed={['officer']}>
                <OfficerApplications />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/officer/licenses"
          element={
            <ProtectedRoute>
              <RoleRoute allowed={['officer']}>
                <OfficerLicenseManagement />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        {/* Admin */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <RoleRoute allowed={['admin']}>
                <AdminDashboard />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute>
              <RoleRoute allowed={['admin']}>
                <AdminUsers />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/officers"
          element={
            <ProtectedRoute>
              <RoleRoute allowed={['admin']}>
                <AdminOfficers />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route
          path="*"
          element={<Navigate to={role ? `/${role}` : '/'} replace />}
        />
      </Routes>
    </Layout>
  );
}

export default App;


