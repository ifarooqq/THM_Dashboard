import { useState } from 'react';
import { useParams, NavLink } from 'react-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '../../api/client';
import { Card, Button, Badge } from '../../components/ui';

interface Project {
  uuid: string;
  name: string;
  status: 'active' | 'completed' | 'pending';
  budget_total: number;
  budget_remaining: number;
}

export function ProjectDetail() {
  const { uuid } = useParams();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');

  const { data: project, isLoading, error } = useQuery({
    queryKey: ['projects', uuid],
    queryFn: async () => {
      const response = await apiFetch<Project>(`/projects/${uuid}`);
      if (!response.ok) throw new Error(response.error?.message || 'Failed to fetch project');
      return response.data;
    }
  });

  const mutation = useMutation({
    mutationFn: async (newName: string) => {
      const res = await apiFetch(`/projects/${uuid}`, {
        method: 'PATCH',
        body: JSON.stringify({ name: newName })
      });
      if (!res.ok) throw new Error(res.error?.message || 'Update failed');
      return res;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      setIsEditing(false);
    }
  });

  if (isLoading) return <div className="p-8">Loading project details...</div>;
  if (error || !project) return <div className="p-8 text-red-500">Error loading project</div>;

  return (
    <div className="p-8 max-w-7xl mx-auto w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <NavLink to="/dashboard/projects" className="text-gray-500 hover:text-[#111B30] text-sm mb-2 block">
            &larr; Back to Projects
          </NavLink>
          <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold text-[#111B30]">{project.name}</h1>
            <Badge color={project.status === 'active' ? 'green' : 'gray'}>{project.status}</Badge>
          </div>
        </div>
        <div className="flex gap-4">
          <Button variant="secondary" onClick={() => { setEditName(project.name); setIsEditing(true); }}>
            Edit Project
          </Button>
          <NavLink to={`/dashboard/projects/${uuid}/rooms`}>
            <Button>View Rooms</Button>
          </NavLink>
        </div>
      </div>

      {/* Budget Summary Bar */}
      <Card className="mb-8">
        <h3 className="font-medium text-gray-700 mb-4">Budget Overview</h3>
        <div className="w-full bg-gray-100 rounded-full h-4 mb-2 overflow-hidden">
          <div 
            className="bg-[#111B30] h-4 rounded-full" 
            style={{ width: `${Math.max(0, 100 - (project.budget_remaining / (project.budget_total || 1)) * 100)}%` }} 
          />
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Spent: ${(project.budget_total - project.budget_remaining).toLocaleString()}</span>
          <span className="font-medium text-[#111B30]">Remaining: ${project.budget_remaining.toLocaleString()}</span>
        </div>
      </Card>

      {/* Edit Modal (Phase 1 simplicity) */}
      {isEditing && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Edit Project</h2>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">Project Name</label>
              <input
                type="text"
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-[#111B30] outline-none"
                value={editName}
                onChange={e => setEditName(e.target.value)}
              />
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setIsEditing(false)}>Cancel</Button>
              <Button 
                onClick={() => mutation.mutate(editName)}
                disabled={mutation.isPending}
              >
                {mutation.isPending ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
            {mutation.isError && <p className="text-red-500 text-sm mt-2">{mutation.error.message}</p>}
          </Card>
        </div>
      )}
    </div>
  );
}
