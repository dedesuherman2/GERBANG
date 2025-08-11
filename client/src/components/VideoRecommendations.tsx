const recommendedVideos = [
  {
    id: "1",
    title: "Tips Membuat Konten Viral",
    channel: "Creator Academy",
    views: "45k views",
    duration: "12:34",
    thumbnail: "https://images.unsplash.com/photo-1542626991-cbc4e32524cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=225"
  },
  {
    id: "2",
    title: "Editing Tutorial Untuk Pemula",
    channel: "Tech Tips",
    views: "32k views",
    duration: "8:45",
    thumbnail: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=225"
  },
  {
    id: "3",
    title: "Setup Gaming Ultimate 2025",
    channel: "Gaming Hub",
    views: "78k views",
    duration: "15:20",
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=225"
  },
  {
    id: "4",
    title: "Strategi Personal Branding",
    channel: "Brand Builder",
    views: "23k views",
    duration: "6:30",
    thumbnail: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=225"
  }
];

export default function VideoRecommendations() {
  return (
    <section className="mb-6">
      <div className="flex justify-between items-center px-4 mb-3">
        <h2 className="text-lg font-semibold">Video Rekomendasi</h2>
        <button className="text-ga-red text-sm" data-testid="button-view-all-recommendations">
          Lihat Semua
        </button>
      </div>
      <div className="flex space-x-4 overflow-x-auto px-4 pb-2 scrollbar-hide">
        {recommendedVideos.map((video) => (
          <div key={video.id} className="flex-shrink-0 w-48" data-testid={`video-recommendation-${video.id}`}>
            <div className="bg-gray-800 rounded-lg overflow-hidden mb-2 relative">
              <img 
                src={video.thumbnail} 
                alt={video.title} 
                className="w-full h-28 object-cover" 
              />
              <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-xs px-1 rounded">
                {video.duration}
              </div>
            </div>
            <h3 className="text-sm font-medium line-clamp-2">{video.title}</h3>
            <p className="text-xs text-gray-400">{video.channel} • {video.views}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
