import { Routes, Route, Navigate } from 'react-router';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { Login } from './features/auth/Login';
import { DashboardLayout } from './features/DashboardLayout';
import { ProjectList } from './features/projects/ProjectList';
import { ProjectDetail } from './features/projects/ProjectDetail';
import { RoomList } from './features/projects/RoomList';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard/projects" replace />} />
      <Route path="/login" element={<Login />} />
      
      <Route path="/dashboard" element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="projects" element={<ProjectList />} />
          <Route path="projects/:uuid" element={<ProjectDetail />} />
          <Route path="projects/:uuid/rooms" element={<RoomList />} />
        </Route>
      </Route>
      
      <Route path="*" element={<div className="p-8 text-center">404 Not Found</div>} />
    </Routes>
  );
}

export default App;
