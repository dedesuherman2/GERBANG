import { useQuery } from "@tanstack/react-query";

interface YouTubeVideo {
  videoId: string;
  title: string;
  thumb: string;
  kategori: string;
}

export default function VideoRecommendations() {
  const { data: videos, isLoading, error } = useQuery({
    queryKey: ["youtube-videos"],
    queryFn: async (): Promise<YouTubeVideo[]> => {
      const response = await fetch("https://script.google.com/macros/s/AKfycbz7zfhCEygWuWVjmuBUgavTbwnmugHek-myjOm9BVxu7GuGkpIc8yTHfx_HHXYtYVe3Yg/exec");
      if (!response.ok) {
        throw new Error("Failed to fetch videos");
      }
      return response.json();
    }
  });

  if (isLoading) {
    return (
      <section className="mb-6">
        <div className="flex justify-between items-center px-4 mb-3">
          <h2 className="text-lg font-semibold">Video Rekomendasi</h2>
          <button className="text-ga-red text-sm" data-testid="button-view-all-recommendations">
            Lihat Semua
          </button>
        </div>
        <div className="flex space-x-4 overflow-x-auto px-4 pb-2 scrollbar-hide">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex-shrink-0 w-48">
              <div className="bg-gray-800 rounded-lg h-28 mb-2 animate-pulse"></div>
              <div className="h-4 bg-gray-800 rounded mb-1 animate-pulse"></div>
              <div className="h-3 bg-gray-800 rounded w-3/4 animate-pulse"></div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (error || !videos) {
    return (
      <section className="mb-6">
        <div className="flex justify-between items-center px-4 mb-3">
          <h2 className="text-lg font-semibold">Video Rekomendasi</h2>
          <button className="text-ga-red text-sm" data-testid="button-view-all-recommendations">
            Lihat Semua
          </button>
        </div>
        <div className="px-4">
          <p className="text-gray-400 text-sm">Failed to load videos</p>
        </div>
      </section>
    );
  }

  return (
    <section className="mb-6">
      <div className="flex justify-between items-center px-4 mb-3">
        <h2 className="text-lg font-semibold">Video Rekomendasi</h2>
        <button className="text-ga-red text-sm" data-testid="button-view-all-recommendations">
          Lihat Semua
        </button>
      </div>
      <div className="flex space-x-4 overflow-x-auto px-4 pb-2 scrollbar-hide">
        {videos.slice(0, 6).map((video, index) => (
          <div key={video.videoId || index} className="flex-shrink-0 w-48" data-testid={`video-recommendation-${video.videoId}`}>
            <div className="bg-gray-800 rounded-lg overflow-hidden mb-2 relative cursor-pointer hover:scale-105 transition-transform">
              <img 
                src={video.thumb} 
                alt={video.title} 
                className="w-full h-28 object-cover" 
                onClick={() => window.open(`https://www.youtube.com/watch?v=${video.videoId}`, '_blank')}
              />
              <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-xs px-1 rounded">
                <i className="fas fa-play text-white"></i>
              </div>
              <div className="absolute top-2 left-2 bg-ga-red text-white text-xs px-2 py-1 rounded">
                {video.kategori}
              </div>
            </div>
            <h3 className="text-sm font-medium line-clamp-2">{video.title}</h3>
            <p className="text-xs text-gray-400">YouTube Video</p>
          </div>
        ))}
      </div>
    </section>
  );
}
