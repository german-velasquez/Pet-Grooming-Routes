import { Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { useData } from './context/DataContext';
import { ChangeCancelAppointment } from './pages/ChangeCancelAppointment';
import { ClientProfile } from './pages/ClientProfile';
import { CreateAppointment } from './pages/CreateAppointment';
import { CRMClients } from './pages/CRMClients';
import { Dashboard } from './pages/Dashboard';
import { GeneralSchedule } from './pages/GeneralSchedule';
import { Login } from './pages/Login';
import { PetProfile } from './pages/PetProfile';
import { Reports } from './pages/Reports';
import { ServicesSettings } from './pages/ServicesSettings';
import { UnitSchedule } from './pages/UnitSchedule';
import { UnitsSettings } from './pages/UnitsSettings';

function ProtectedLayout() {
  const { activeRole } = useData();
  if (!activeRole) return <Navigate to="/login" replace />;
  return <Layout />;
}

export default function App() {
  const { activeRole } = useData();

  return (
    <Routes>
      <Route path="/login" element={activeRole ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route element={<ProtectedLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/schedule" element={<GeneralSchedule />} />
        <Route path="/unit-schedule" element={<UnitSchedule />} />
        <Route path="/appointments/new" element={<CreateAppointment />} />
        <Route path="/appointments/change-cancel" element={<ChangeCancelAppointment />} />
        <Route path="/crm" element={<CRMClients />} />
        <Route path="/crm/:id" element={<ClientProfile />} />
        <Route path="/pets/:id" element={<PetProfile />} />
        <Route path="/units" element={<UnitsSettings />} />
        <Route path="/services" element={<ServicesSettings />} />
        <Route path="/reports" element={<Reports />} />
      </Route>
      <Route path="*" element={<Navigate to={activeRole ? '/dashboard' : '/login'} replace />} />
    </Routes>
  );
}
