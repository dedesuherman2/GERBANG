import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

const features = [
  {
    icon: "fas fa-video",
    title: "Streaming Supernatural",
    description: "Konten paranormal berkualitas HD hingga 4K.",
    color: "bg-ga-red"
  },
  {
    icon: "fas fa-ghost",
    title: "Investigasi Hantu",
    description: "Eksplorasi tempat-tempat angker dengan teknologi terdepan.",
    color: "bg-ga-red"
  },
  {
    icon: "fas fa-moon",
    title: "Konten Mistis",
    description: "Cerita dan fenomena supernatural dari berbagai budaya.",
    color: "bg-purple-600"
  }
];

const teamMembers = [
  {
    name: "BANG DHE",
    role: "Solo Explore / Editing / Kameramen",
    description: "Otak kreatif di balik terciptanya GERBANGTV, pengatur ide, konsep, dan arah eksplorasi astral dengan visi yang memadukan teknologi dan misteri.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
  },
  {
    name: "BUNDA AYU",
    role: "Spritualist",
    description: "Ahli spiritual yang memimpin pengembangan konten mistis dan fenomena supranatural GERBANGTV",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b1e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
  },
  {
    name: "BANG HADI",
    role: "Ilustrator Mahluk Halus & Tak Kasat Mata",
    description: "Ilustrator yang menghidupkan gambaran makhluk gaib dan fenomena tak kasat mata untuk memperkuat atmosfer GERBANGTV",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
  }
];

const socialMedia = [
  {
    platform: "TikTok",
    handle: "@gerbangastralexplore",
    icon: "fab fa-tiktok"
  },
  {
    platform: "YouTube",
    handle: "@gerbangastral",
    icon: "fab fa-youtube"
  },
  {
    platform: "Instagram",
    handle: "@GERBANGASTRAL",
    icon: "fab fa-instagram"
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
      <div className="p-4 space-y-6">
        
        {/* Logo and Brand Section */}
        <div className="text-center mb-8">
          <div className="w-24 h-24 mx-auto mb-6 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-300 to-gray-600 rounded-2xl shadow-2xl"></div>
            <div className="absolute inset-2 bg-ga-dark rounded-xl flex items-center justify-center">
              <span className="text-2xl font-bold text-white">GA</span>
            </div>
          </div>
          
          <h1 className="text-3xl font-bold mb-4">
            <span className="text-white">GERBANG</span>
            <span className="text-ga-red">ASTRAL</span>
          </h1>
          
          <p className="text-gray-300 text-sm leading-relaxed px-4">
            Platform streaming supernatural terdepan yang menghadirkan konten paranormal, mistis, dan investigasi hantu terbaik. Kami berkomitmen memberikan pengalaman menonton yang mendebarkan namun aman untuk eksplorasi dunia supernatural.
          </p>
        </div>

        {/* Content Warning */}
        <div className="bg-gradient-to-r from-yellow-700 to-orange-800 rounded-lg p-4 mb-6">
          <div className="flex items-start space-x-3">
            <i className="fas fa-exclamation-triangle text-yellow-300 text-lg mt-1"></i>
            <div>
              <h3 className="text-yellow-200 font-semibold mb-2">Peringatan Konten</h3>
              <p className="text-yellow-100 text-sm">
                Konten kami mengandung materi supernatural yang mungkin tidak cocok untuk semua usia. Disarankan untuk penonton dewasa dengan mental yang kuat.
              </p>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4">Fitur Unggulan</h2>
          <div className="space-y-3">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-800 bg-opacity-50 rounded-lg p-4" data-testid={`feature-${index}`}>
                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center`}>
                    <i className={`${feature.icon} text-white text-lg`}></i>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">{feature.title}</h3>
                    <p className="text-gray-400 text-sm">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4">Tim Kami</h2>
          <div className="space-y-4">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-gray-800 bg-opacity-50 rounded-lg p-4" data-testid={`team-${index}`}>
                <div className="flex items-start space-x-3">
                  <img 
                    src={member.avatar} 
                    alt={member.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="text-white font-bold text-lg">{member.name}</h3>
                    <p className="text-ga-red text-sm font-medium mb-2">{member.role}</p>
                    <p className="text-gray-400 text-sm leading-relaxed">{member.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Social Media Section */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4 text-center">Ikuti Media Sosial Kami</h2>
          <div className="space-y-3">
            {socialMedia.map((social, index) => (
              <div key={index} className="bg-gray-800 bg-opacity-50 rounded-lg p-4" data-testid={`social-${index}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-700 rounded-lg flex items-center justify-center">
                      <i className={`${social.icon} text-white text-lg`}></i>
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">{social.platform}</h3>
                      <p className="text-gray-400 text-sm">{social.handle}</p>
                    </div>
                  </div>
                  <button className="bg-ga-red text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-600 transition-colors">
                    Follow
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 mt-8">
          <button 
            className="bg-ga-red text-white py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 hover:bg-red-600 transition-colors"
            onClick={() => window.location.href = '/'}
            data-testid="button-dashboard"
          >
            <i className="fas fa-home"></i>
            <span>Ke Dashboard</span>
          </button>
          <button 
            className="bg-gray-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 hover:bg-gray-600 transition-colors"
            onClick={() => window.location.href = '/content'}
            data-testid="button-content"
          >
            <i className="fas fa-play"></i>
            <span>Tonton Konten</span>
          </button>
        </div>

      </div>
    </div>
  );
}
