import { useQuery } from "@tanstack/react-query";

interface YouTubeVideo {
  videoId: string;
  title: string;
  thumb: string;
  kategori: string;
}

export default function VideoPopular() {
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
          <h2 className="text-lg font-semibold">Video Popular</h2>
          <button className="text-ga-red text-sm" data-testid="button-view-all-popular">
            Lihat Semua
          </button>
        </div>
        <div className="space-y-3 px-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex space-x-3">
              <div className="w-24 h-16 bg-gray-800 rounded-lg animate-pulse"></div>
              <div className="flex-1">
                <div className="h-4 bg-gray-800 rounded mb-2 animate-pulse"></div>
                <div className="h-3 bg-gray-800 rounded w-3/4 animate-pulse"></div>
              </div>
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
          <h2 className="text-lg font-semibold">Video Popular</h2>
          <button className="text-ga-red text-sm" data-testid="button-view-all-popular">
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
        <h2 className="text-lg font-semibold">Video Popular</h2>
        <button className="text-ga-red text-sm" data-testid="button-view-all-popular">
          Lihat Semua
        </button>
      </div>
      <div className="space-y-3 px-4">
        {videos.slice(6, 9).map((video, index) => (
          <div 
            key={video.videoId || index} 
            className="flex space-x-3 cursor-pointer hover:bg-gray-800/50 p-2 rounded-lg transition-colors" 
            data-testid={`popular-video-${video.videoId}`}
            onClick={() => window.open(`https://www.youtube.com/watch?v=${video.videoId}`, '_blank')}
          >
            <div className="w-24 h-16 bg-gray-800 rounded-lg overflow-hidden relative flex-shrink-0">
              <img 
                src={video.thumb} 
                alt={video.title} 
                className="w-full h-full object-cover" 
              />
              <div className="absolute bottom-1 right-1 bg-black bg-opacity-75 text-xs px-1 rounded">
                <i className="fas fa-play text-white"></i>
              </div>
              <div className="absolute top-1 left-1 bg-ga-red text-white text-xs px-1 py-0.5 rounded">
                {video.kategori}
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-medium line-clamp-2 mb-1">{video.title}</h3>
              <p className="text-xs text-gray-400">YouTube • {video.kategori}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
