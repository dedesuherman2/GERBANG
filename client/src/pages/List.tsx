import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";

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

  if (isLoading || playlistsLoading) {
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
        <h1 className="text-2xl font-bold mb-6">Playlist Saya</h1>
        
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
    </div>
  );
}
