import { useQuery } from '@tanstack/react-query';
import { NavLink } from 'react-router';
import { apiFetch } from '../../api/client';
import { Card, Badge } from '../../components/ui';

interface Project {
  uuid: string;
  name: string;
  status: 'active' | 'completed' | 'pending';
  property_address: string;
  room_count: number;
}

export function ProjectList() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['projects'],
    queryFn: async () => {
      const response = await apiFetch<Project[]>('/projects');
      if (!response.ok) throw new Error(response.error?.message || 'Failed to fetch projects');
      return response.data || [];
    }
  });

  if (isLoading) return <div className="p-8">Loading projects...</div>;
  if (error) return <div className="p-8 text-red-500">Error loading projects: {(error as Error).message}</div>;

  return (
    <div className="p-8 max-w-7xl mx-auto w-full">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-[#111B30]">Projects</h1>
        <button className="bg-[#111B30] text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-800 transition-colors">
          New Project
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data?.map(project => (
          <NavLink key={project.uuid} to={`/dashboard/projects/${project.uuid}`} className="block">
            <Card className="hover:shadow-md transition-shadow h-full flex flex-col cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-lg text-gray-900 line-clamp-1">{project.name}</h3>
                <Badge color={project.status === 'active' ? 'green' : project.status === 'completed' ? 'blue' : 'gray'}>
                  {project.status}
                </Badge>
              </div>
              <p className="text-sm text-gray-500 mb-4 flex-1 line-clamp-2">
                {project.property_address || 'No address provided'}
              </p>
              <div className="flex justify-between items-center pt-4 border-t border-gray-100 text-sm text-gray-600">
                <span>{project.room_count} Rooms</span>
                <span className="text-[#111B30] font-medium group-hover:underline">View Details &rarr;</span>
              </div>
            </Card>
          </NavLink>
        ))}
        {data?.length === 0 && (
          <div className="col-span-full py-12 text-center text-gray-500 bg-white rounded-xl border border-dashed border-gray-300">
            No projects found. Create your first project to get started.
          </div>
        )}
      </div>
    </div>
  );
}
