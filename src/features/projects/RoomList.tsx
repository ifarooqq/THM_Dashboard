import { useState, useEffect } from 'react';
import { useParams, NavLink } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '../../api/client';
import { Card } from '../../components/ui';

interface Room {
  uuid: string;
  name: string;
  floor: string;
  room_type: string;
  thumbnail_uuid?: string;
}

const RoomThumbnail = ({ fileUuid }: { fileUuid?: string }) => {
  const [imgUrl, setImgUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!fileUuid) return;
    
    let active = true;
    const fetchImg = async () => {
      // Must use apiFetch to pass credentials/cookies/CSRF if needed, then read as Blob
      try {
        const response = await fetch(`/api/v1/files/${fileUuid}/download`, {
          credentials: 'include',
        });
        if (response.ok && active) {
          const blob = await response.blob();
          setImgUrl(URL.createObjectURL(blob));
        }
      } catch (err) {
        console.error('Failed to load image', err);
      }
    };
    
    fetchImg();
    
    return () => {
      active = false;
      if (imgUrl) URL.revokeObjectURL(imgUrl);
    };
  }, [fileUuid]);

  if (!imgUrl) {
    return <div className="w-full h-32 bg-gray-200 flex items-center justify-center text-gray-400 text-sm">No Image</div>;
  }
  
  return <img src={imgUrl} alt="Room Thumbnail" className="w-full h-32 object-cover" />;
};

export function RoomList() {
  const { uuid } = useParams();

  const { data: rooms, isLoading, error } = useQuery({
    queryKey: ['projects', uuid, 'rooms'],
    queryFn: async () => {
      const response = await apiFetch<Room[]>(`/projects/${uuid}/rooms`);
      if (!response.ok) throw new Error(response.error?.message || 'Failed to fetch rooms');
      return response.data || [];
    }
  });

  if (isLoading) return <div className="p-8">Loading rooms...</div>;
  if (error) return <div className="p-8 text-red-500">Error loading rooms</div>;

  // Group by floor
  const groupedRooms = rooms?.reduce((acc, room) => {
    const floor = room.floor || 'Unassigned';
    if (!acc[floor]) acc[floor] = [];
    acc[floor].push(room);
    return acc;
  }, {} as Record<string, Room[]>) || {};

  return (
    <div className="p-8 max-w-7xl mx-auto w-full">
      <div className="mb-8">
        <NavLink to={`/dashboard/projects/${uuid}`} className="text-gray-500 hover:text-[#111B30] text-sm mb-2 block">
          &larr; Back to Project
        </NavLink>
        <h1 className="text-3xl font-bold text-[#111B30]">Rooms</h1>
      </div>

      {Object.entries(groupedRooms).length === 0 ? (
        <div className="py-12 text-center text-gray-500 bg-white rounded-xl border border-dashed border-gray-300">
          No rooms found.
        </div>
      ) : (
        Object.entries(groupedRooms).map(([floor, floorRooms]) => (
          <div key={floor} className="mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4 pb-2 border-b border-gray-200">Floor: {floor}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {floorRooms.map(room => (
                <Card key={room.uuid} className="overflow-hidden !p-0">
                  <RoomThumbnail fileUuid={room.thumbnail_uuid} />
                  <div className="p-4">
                    <h3 className="font-bold text-lg text-gray-900">{room.name}</h3>
                    <p className="text-sm text-gray-500">{room.room_type}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
