const podcasts = [
  {
    id: "1",
    title: "Tech Talk Indonesia",
    episode: "Episode #45: AI dan Masa Depan",
    duration: "45 min",
    thumbnail: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "2",
    title: "Startup Stories",
    episode: "Kisah Sukses Founder Muda",
    duration: "32 min",
    thumbnail: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "3",
    title: "Daily Inspiration",
    episode: "Motivasi Harian untuk Sukses",
    duration: "15 min",
    thumbnail: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "4",
    title: "Creative Minds",
    episode: "Interview dengan Kreator Top",
    duration: "38 min",
    thumbnail: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  }
];

export default function Podcast() {
  return (
    <section className="mb-6">
      <div className="flex justify-between items-center px-4 mb-3">
        <h2 className="text-lg font-semibold">Podcast</h2>
        <button className="text-ga-red text-sm" data-testid="button-view-all-podcasts">
          Lihat Semua
        </button>
      </div>
      <div className="flex space-x-4 overflow-x-auto px-4 pb-2 scrollbar-hide">
        {podcasts.map((podcast) => (
          <div key={podcast.id} className="flex-shrink-0 w-48" data-testid={`podcast-${podcast.id}`}>
            <div className="bg-gray-800 rounded-lg overflow-hidden mb-2">
              <img 
                src={podcast.thumbnail} 
                alt={podcast.title} 
                className="w-full h-32 object-cover" 
              />
            </div>
            <h3 className="text-sm font-medium line-clamp-2 mb-1">{podcast.title}</h3>
            <p className="text-xs text-gray-400">{podcast.episode}</p>
            <p className="text-xs text-gray-500">{podcast.duration}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
