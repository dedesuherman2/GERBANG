import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import ImageSlideshow from "@/components/ImageSlideshow";
import VideoRecommendations from "@/components/VideoRecommendations";
import ShortPopular from "@/components/ShortPopular";
import VideoPopular from "@/components/VideoPopular";
import Podcast from "@/components/Podcast";

export default function Dashboard() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

  // Redirect to home if not authenticated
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

  return (
    <div className="min-h-screen bg-ga-dark text-white pb-20">
      {/* Header */}
      <header className="bg-ga-gray border-b border-gray-800 sticky top-0 z-40">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-ga-red to-red-700 rounded-lg flex items-center justify-center">
              <span className="text-sm font-bold">GA</span>
            </div>
            <span className="font-semibold text-lg">Gerbang Astral</span>
          </div>
          <div className="flex items-center space-x-3">
            <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors" data-testid="button-search">
              <i className="fas fa-search text-gray-400"></i>
            </button>
            <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors" data-testid="button-notifications">
              <i className="fas fa-bell text-gray-400"></i>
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
      <main>
        <ImageSlideshow />
        <VideoRecommendations />
        <ShortPopular />
        <VideoPopular />
        <Podcast />
      </main>
    </div>
  );
}
