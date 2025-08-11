const popularVideos = [
  {
    id: "1",
    title: "Review Gadget Terbaru 2025: Worth It atau Tidak?",
    channel: "Tech Review ID",
    views: "234k views",
    timeAgo: "2 hari lalu",
    duration: "10:15",
    thumbnail: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=133"
  },
  {
    id: "2",
    title: "Vlog Harian: Productive Morning Routine",
    channel: "Lifestyle Vlogger",
    views: "156k views",
    timeAgo: "1 hari lalu",
    duration: "15:30",
    thumbnail: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=133"
  },
  {
    id: "3",
    title: "Strategi Bisnis Online untuk Gen Z",
    channel: "Business Mentor",
    views: "89k views",
    timeAgo: "3 hari lalu",
    duration: "22:45",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=133"
  }
];

export default function VideoPopular() {
  return (
    <section className="mb-6">
      <div className="flex justify-between items-center px-4 mb-3">
        <h2 className="text-lg font-semibold">Video Popular</h2>
        <button className="text-ga-red text-sm" data-testid="button-view-all-popular">
          Lihat Semua
        </button>
      </div>
      <div className="space-y-3 px-4">
        {popularVideos.map((video) => (
          <div key={video.id} className="flex space-x-3" data-testid={`popular-video-${video.id}`}>
            <div className="w-24 h-16 bg-gray-800 rounded-lg overflow-hidden relative flex-shrink-0">
              <img 
                src={video.thumbnail} 
                alt={video.title} 
                className="w-full h-full object-cover" 
              />
              <div className="absolute bottom-1 right-1 bg-black bg-opacity-75 text-xs px-1 rounded">
                {video.duration}
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-medium line-clamp-2 mb-1">{video.title}</h3>
              <p className="text-xs text-gray-400">{video.channel} • {video.views} • {video.timeAgo}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
