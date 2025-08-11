import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

const categories = ["Semua", "Video", "Podcast", "Tutorial", "Live"];

const contentItems = [
  {
    id: "1",
    title: "Video Production Tips",
    timeAgo: "15 min ago",
    thumbnail: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    category: "Video"
  },
  {
    id: "2",
    title: "Camera Techniques",
    timeAgo: "1 hour ago",
    thumbnail: "https://images.unsplash.com/photo-1542626991-cbc4e32524cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    category: "Tutorial"
  },
  {
    id: "3",
    title: "Home Studio Setup",
    timeAgo: "2 hours ago",
    thumbnail: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    category: "Video"
  },
  {
    id: "4",
    title: "Video Editing Guide",
    timeAgo: "3 hours ago",
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    category: "Tutorial"
  },
  {
    id: "5",
    title: "Lifestyle Content",
    timeAgo: "5 hours ago",
    thumbnail: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    category: "Video"
  },
  {
    id: "6",
    title: "Social Media Strategy",
    timeAgo: "1 day ago",
    thumbnail: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    category: "Tutorial"
  }
];

export default function Content() {
  const [activeCategory, setActiveCategory] = useState("Semua");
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
    ? contentItems 
    : contentItems.filter(item => item.category === activeCategory);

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
        <div className="grid grid-cols-2 gap-4">
          {filteredContent.map((item) => (
            <div key={item.id} className="bg-gray-800 rounded-lg overflow-hidden" data-testid={`content-item-${item.id}`}>
              <img 
                src={item.thumbnail} 
                alt={item.title} 
                className="w-full h-32 object-cover" 
              />
              <div className="p-3">
                <h3 className="text-sm font-medium mb-1">{item.title}</h3>
                <p className="text-xs text-gray-400">{item.timeAgo}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
