import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";

interface YouTubeVideo {
  videoId: string;
  title: string;
  thumb: string;
  kategori: string;
}

export default function List() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  const { data: playlists, isLoading: playlistsLoading } = useQuery({
    queryKey: ["/api/playlists"],
    enabled: isAuthenticated,
  });

  // Fetch YouTube videos
  const { data: videos, isLoading: videosLoading } = useQuery({
    queryKey: ["youtube-videos"],
    queryFn: async (): Promise<YouTubeVideo[]> => {
      const response = await fetch("https://script.google.com/macros/s/AKfycbz7zfhCEygWuWVjmuBUgavTbwnmugHek-myjOm9BVxu7GuGkpIc8yTHfx_HHXYtYVe3Yg/exec");
      if (!response.ok) {
        throw new Error("Failed to fetch videos");
      }
      return response.json();
    }
  });

  const handleVideoClick = (videoId: string) => {
    window.location.href = `/video?v=${videoId}`;
  };

  const defaultPlaylists = [
    {
      id: "favorites",
      name: "Favorit Saya",
      description: "12 video • 3 jam 45 menit",
      icon: "fas fa-play",
      color: "bg-ga-red"
    },
    {
      id: "watch-later",
      name: "Tonton Nanti",
      description: "8 video • 2 jam 15 menit",
      icon: "fas fa-clock",
      color: "bg-blue-600"
    },
    {
      id: "downloads",
      name: "Download",
      description: "5 video • 1 jam 30 menit",
      icon: "fas fa-download",
      color: "bg-green-600"
    }
  ];

  if (isLoading || playlistsLoading || videosLoading) {
    return (
      <div className="min-h-screen bg-ga-dark text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-ga-red border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const allPlaylists = [...defaultPlaylists, ...(Array.isArray(playlists) ? playlists : [])];

  return (
    <div className="min-h-screen bg-ga-dark text-white pb-20">
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-6">Playlist & Video</h1>
        
        {/* Playlists Section */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Playlist Saya</h2>
          <div className="space-y-4">
            {allPlaylists.map((playlist) => (
              <div key={playlist.id} className="bg-gray-800 rounded-lg p-4" data-testid={`playlist-${playlist.id}`}>
                <div className="flex items-center space-x-4">
                  <div className={`w-16 h-16 ${playlist.color} rounded-lg flex items-center justify-center`}>
                    <i className={`${playlist.icon} text-white text-xl`}></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{playlist.name}</h3>
                    <p className="text-sm text-gray-400">{playlist.description}</p>
                  </div>
                  <button className="text-gray-400 hover:text-white" data-testid={`playlist-menu-${playlist.id}`}>
                    <i className="fas fa-ellipsis-v"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Videos Section */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Video Terbaru</h2>
          <div className="grid grid-cols-2 gap-4">
            {(videos || []).slice(0, 4).map((video, index) => (
              <div 
                key={video.videoId || index} 
                className="bg-gray-800 rounded-lg overflow-hidden cursor-pointer hover:scale-105 transition-transform" 
                data-testid={`recent-video-${video.videoId}`}
                onClick={() => handleVideoClick(video.videoId)}
              >
                <div className="relative">
                  <img 
                    src={video.thumb} 
                    alt={video.title} 
                    className="w-full h-24 object-cover" 
                  />
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-xs px-1 rounded">
                    <i className="fas fa-play text-white"></i>
                  </div>
                  {video.kategori && (
                    <div className="absolute top-2 left-2 bg-ga-red text-white text-xs px-1 py-0.5 rounded">
                      {video.kategori}
                    </div>
                  )}
                </div>
                <div className="p-3">
                  <h3 className="text-xs font-medium mb-1 line-clamp-2">{video.title}</h3>
                  <p className="text-xs text-gray-400">YouTube</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Popular Videos List */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Video Populer</h2>
          <div className="space-y-3">
            {(videos || []).slice(4, 8).map((video, index) => (
              <div 
                key={video.videoId || index} 
                className="flex items-center space-x-3 bg-gray-800 rounded-lg p-3 cursor-pointer hover:bg-gray-700 transition-colors" 
                data-testid={`popular-video-${video.videoId}`}
                onClick={() => handleVideoClick(video.videoId)}
              >
                <div className="relative">
                  <img 
                    src={video.thumb} 
                    alt={video.title} 
                    className="w-16 h-12 object-cover rounded" 
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <i className="fas fa-play text-white text-sm bg-black bg-opacity-50 rounded-full p-1"></i>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium line-clamp-2">{video.title}</h3>
                  <p className="text-xs text-gray-400 mt-1">{video.kategori || 'Video'}</p>
                </div>
                <button className="text-gray-400 hover:text-white">
                  <i className="fas fa-ellipsis-v"></i>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
