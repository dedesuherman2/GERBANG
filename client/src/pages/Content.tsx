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

export default function Content() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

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

  // Get unique categories from videos
  const categories = ["Semua", ...Array.from(new Set(videos?.map(video => video.kategori).filter(Boolean) || []))];

  const handleVideoClick = (videoId: string) => {
    window.location.href = `/video?v=${videoId}`;
  };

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

  if (isLoading) {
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

  const filteredContent = activeCategory === "Semua" 
    ? (videos || [])
    : (videos || []).filter(video => video.kategori === activeCategory);

  return (
    <div className="min-h-screen bg-ga-dark text-white pb-20">
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-6">Content Library</h1>
        
        {/* Categories */}
        <div className="flex space-x-3 mb-6 overflow-x-auto scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
                activeCategory === category
                  ? "bg-ga-red text-white"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
              data-testid={`category-${category.toLowerCase()}`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Content Grid */}
        {videosLoading ? (
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-gray-800 rounded-lg overflow-hidden">
                <div className="w-full h-32 bg-gray-700 animate-pulse"></div>
                <div className="p-3">
                  <div className="h-4 bg-gray-700 rounded mb-2 animate-pulse"></div>
                  <div className="h-3 bg-gray-700 rounded w-1/2 animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {filteredContent.map((video, index) => (
              <div 
                key={video.videoId || index} 
                className="bg-gray-800 rounded-lg overflow-hidden cursor-pointer hover:scale-105 transition-transform" 
                data-testid={`content-item-${video.videoId}`}
                onClick={() => handleVideoClick(video.videoId)}
              >
                <div className="relative">
                  <img 
                    src={video.thumb} 
                    alt={video.title} 
                    className="w-full h-32 object-cover" 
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
                  <h3 className="text-sm font-medium mb-1 line-clamp-2">{video.title}</h3>
                  <p className="text-xs text-gray-400">YouTube • {video.kategori || 'Video'}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
