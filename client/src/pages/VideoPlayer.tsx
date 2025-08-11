import { useEffect, useState } from "react";
import { useLocation, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";

interface YouTubeVideo {
  videoId: string;
  title: string;
  thumb: string;
  kategori: string;
}

export default function VideoPlayer() {
  const [location] = useLocation();
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();
  const [currentVideoId, setCurrentVideoId] = useState<string>("");
  const [relatedVideos, setRelatedVideos] = useState<YouTubeVideo[]>([]);

  // Extract video ID from URL params
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const videoId = urlParams.get('v');
    if (videoId) {
      setCurrentVideoId(videoId);
    }
  }, [location]);

  // Redirect to login if not authenticated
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

  // Fetch all videos for related videos section
  const { data: videos } = useQuery({
    queryKey: ["youtube-videos"],
    queryFn: async (): Promise<YouTubeVideo[]> => {
      const response = await fetch("https://script.google.com/macros/s/AKfycbz7zfhCEygWuWVjmuBUgavTbwnmugHek-myjOm9BVxu7GuGkpIc8yTHfx_HHXYtYVe3Yg/exec");
      if (!response.ok) {
        throw new Error("Failed to fetch videos");
      }
      return response.json();
    }
  });

  // Set related videos when data is loaded
  useEffect(() => {
    if (videos) {
      const related = videos.filter(video => video.videoId !== currentVideoId).slice(0, 8);
      setRelatedVideos(related);
    }
  }, [videos, currentVideoId]);

  // Find current video info
  const currentVideo = videos?.find(video => video.videoId === currentVideoId);

  const handleVideoSelect = (videoId: string) => {
    setCurrentVideoId(videoId);
    window.history.pushState({}, '', `/video?v=${videoId}`);
  };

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

  if (!currentVideoId) {
    return (
      <div className="min-h-screen bg-ga-dark text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">No Video Selected</h1>
          <Link href="/">
            <button className="bg-ga-red text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors">
              Back to Dashboard
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ga-dark text-white pb-20">
      {/* Header */}
      <header className="bg-transparent border-b border-transparent sticky top-0 z-40">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Link href="/">
              <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors" data-testid="button-back">
                <i className="fas fa-arrow-left text-gray-400"></i>
              </button>
            </Link>
            <img 
              src="https://i.imgur.com/oewIrJ1.png" 
              alt="GA Logo" 
              className="w-8 h-8 object-contain"
            />
            <span className="font-semibold text-lg">Video Player</span>
          </div>
          <div className="flex items-center space-x-3">
            <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors" data-testid="button-share">
              <i className="fas fa-share text-gray-400"></i>
            </button>
            <button 
              className="w-8 h-8 bg-ga-red rounded-full flex items-center justify-center"
              onClick={() => window.location.href = "/api/logout"}
              data-testid="button-profile"
            >
              <i className="fas fa-user text-sm"></i>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 py-6">
        {/* Video Player Section */}
        <div className="mb-6">
          <div className="relative bg-black rounded-lg overflow-hidden aspect-video mb-4">
            <iframe
              src={`https://www.youtube.com/embed/${currentVideoId}?autoplay=1&rel=0&modestbranding=1`}
              title={currentVideo?.title || "Video Player"}
              className="w-full h-full"
              allowFullScreen
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              data-testid="video-iframe"
            ></iframe>
          </div>

          {/* Video Info */}
          <div className="space-y-3">
            <h1 className="text-xl font-bold leading-tight" data-testid="video-title">
              {currentVideo?.title || "Loading video..."}
            </h1>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                {currentVideo?.kategori && (
                  <span className="bg-ga-red text-white text-xs px-2 py-1 rounded">
                    {currentVideo.kategori}
                  </span>
                )}
                <span className="text-gray-400 text-sm">YouTube Video</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors" data-testid="button-like">
                  <i className="fas fa-thumbs-up text-gray-400"></i>
                </button>
                <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors" data-testid="button-dislike">
                  <i className="fas fa-thumbs-down text-gray-400"></i>
                </button>
                <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors" data-testid="button-bookmark">
                  <i className="fas fa-bookmark text-gray-400"></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Related Videos */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Video Lainnya</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedVideos.map((video) => (
              <div
                key={video.videoId}
                className="flex space-x-3 p-3 hover:bg-gray-800/50 rounded-lg cursor-pointer transition-colors"
                onClick={() => handleVideoSelect(video.videoId)}
                data-testid={`related-video-${video.videoId}`}
              >
                <div className="w-40 h-24 bg-gray-800 rounded-lg overflow-hidden relative flex-shrink-0">
                  <img 
                    src={video.thumb} 
                    alt={video.title} 
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute bottom-1 right-1 bg-black bg-opacity-75 text-xs px-1 rounded">
                    <i className="fas fa-play text-white"></i>
                  </div>
                  {video.kategori && (
                    <div className="absolute top-1 left-1 bg-ga-red text-white text-xs px-1 py-0.5 rounded">
                      {video.kategori}
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-medium line-clamp-3 mb-2">{video.title}</h3>
                  <p className="text-xs text-gray-400">YouTube • {video.kategori || 'Video'}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}