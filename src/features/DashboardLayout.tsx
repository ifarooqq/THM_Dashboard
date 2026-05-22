import { Outlet } from 'react-router';
import { Sidebar } from '../components/ui';
import { useSyncPoller } from './sync/useSyncPoller';

export function DashboardLayout() {
  // Start background sync polling when dashboard is active
  useSyncPoller();

  return (
    <div className="flex min-h-screen bg-[#F7F8FA]">
      <Sidebar />
      <main className="flex-1 flex flex-col h-screen overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
