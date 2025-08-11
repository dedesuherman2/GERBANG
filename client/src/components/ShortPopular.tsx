const shortVideos = [
  {
    id: "1",
    title: "Tips Editing Cepat",
    views: "1.2M views",
    duration: "0:30",
    thumbnail: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=533"
  },
  {
    id: "2",
    title: "Dance Challenge Viral",
    views: "890k views",
    duration: "0:45",
    thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=533"
  },
  {
    id: "3",
    title: "Resep 1 Menit",
    views: "654k views",
    duration: "1:00",
    thumbnail: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=533"
  },
  {
    id: "4",
    title: "Hack Smartphone",
    views: "432k views",
    duration: "0:40",
    thumbnail: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=533"
  }
];

export default function ShortPopular() {
  return (
    <section className="mb-6">
      <div className="flex justify-between items-center px-4 mb-3">
        <h2 className="text-lg font-semibold">Short Popular</h2>
        <button className="text-ga-red text-sm" data-testid="button-view-all-shorts">
          Lihat Semua
        </button>
      </div>
      <div className="flex space-x-3 overflow-x-auto px-4 pb-2 scrollbar-hide">
        {shortVideos.map((video) => (
          <div key={video.id} className="flex-shrink-0 w-32" data-testid={`short-video-${video.id}`}>
            <div className="bg-gray-800 rounded-lg overflow-hidden mb-2 relative aspect-[9/16]">
              <img 
                src={video.thumbnail} 
                alt={video.title} 
                className="w-full h-full object-cover" 
              />
              <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-xs px-1 rounded">
                {video.duration}
              </div>
              <div className="absolute bottom-2 left-2 text-white">
                <i className="fas fa-play text-lg"></i>
              </div>
            </div>
            <h3 className="text-xs font-medium line-clamp-2">{video.title}</h3>
            <p className="text-xs text-gray-400">{video.views}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
