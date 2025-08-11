import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

const features = [
  {
    icon: "fas fa-video",
    title: "Video Berkualitas Tinggi",
    color: "bg-ga-red"
  },
  {
    icon: "fas fa-podcast",
    title: "Podcast Eksklusif",
    color: "bg-ga-red"
  },
  {
    icon: "fas fa-shopping-bag",
    title: "Merchandise Official",
    color: "bg-ga-red"
  },
  {
    icon: "fas fa-users",
    title: "Komunitas Kreator",
    color: "bg-ga-red"
  }
];

export default function Tentang() {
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

  return (
    <div className="min-h-screen bg-ga-dark text-white pb-20">
      <div className="p-4">
        <div className="text-center mb-8">
          <div className="w-24 h-24 mx-auto mb-4 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-ga-red to-red-700 rounded-2xl shadow-2xl"></div>
            <div className="absolute inset-2 bg-ga-dark rounded-xl flex items-center justify-center">
              <span className="text-2xl font-bold text-white">GA</span>
            </div>
          </div>
          <h1 className="text-2xl font-bold mb-2">Gerbang Astral</h1>
          <p className="text-gray-400 text-sm">Platform Konten Digital Terdepan</p>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold mb-3">Tentang Kami</h2>
            <p className="text-gray-300 text-sm leading-relaxed">
              Gerbang Astral adalah platform konten digital yang menghubungkan kreator dengan audiens mereka. 
              Kami menyediakan berbagai macam konten berkualitas tinggi mulai dari video, podcast, hingga merchandise eksklusif.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-3">Fitur Utama</h2>
            <div className="space-y-3">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3" data-testid={`feature-${index}`}>
                  <div className={`w-8 h-8 ${feature.color} rounded-lg flex items-center justify-center`}>
                    <i className={`${feature.icon} text-white text-sm`}></i>
                  </div>
                  <span className="text-sm text-gray-300">{feature.title}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-3">Hubungi Kami</h2>
            <div className="space-y-2">
              <p className="text-sm text-gray-300">Email: support@gerbangastral.com</p>
              <p className="text-sm text-gray-300">Website: www.gerbangastral.com</p>
            </div>
          </div>

          <div className="text-center pt-8 border-t border-gray-800">
            <p className="text-xs text-gray-500">©2025 Gerbang Astral</p>
            <p className="text-xs text-gray-500">All rights reserved</p>
            <p className="text-xs text-gray-500 mt-2">Version 1.0.0</p>
          </div>
        </div>
      </div>
    </div>
  );
}
