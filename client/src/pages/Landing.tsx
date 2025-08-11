import { Button } from "@/components/ui/button";

export default function Landing() {
  const handleGoogleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4 relative text-white">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://i.imgur.com/GROoaI8.jpeg')"
        }}
      ></div>
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40"></div>
      
      {/* Logo Section */}
      <div className="text-center mb-8 z-10">
        <div className="relative inline-block">
          {/* GA Logo with enhanced visibility */}
          <div className="w-32 h-32 mx-auto mb-6 relative">
            <img 
              src="https://i.imgur.com/oewIrJ1.png" 
              alt="Gerbang Astral Logo" 
              className="w-full h-full object-contain drop-shadow-2xl filter brightness-110"
            />
          </div>
          
          <h1 className="text-2xl font-bold mb-2 text-white drop-shadow-lg">Bersiaplah Untuk Melampaui</h1>
          <h2 className="text-2xl font-bold mb-6 text-white drop-shadow-lg">Batas Logikamu</h2>
          <p className="text-gray-200 text-base mb-8 drop-shadow-md">Untuk Melanjutkan Silakan Login</p>
        </div>
      </div>

      {/* Login Button */}
      <div className="w-full max-w-sm z-10">
        <Button 
          onClick={handleGoogleLogin}
          data-testid="button-google-login"
          className="w-full bg-white text-gray-700 font-medium py-4 px-6 rounded-lg flex items-center justify-center space-x-3 hover:bg-gray-100 active:bg-gray-200 transition-all duration-200 shadow-2xl hover:shadow-3xl hover:scale-105 active:scale-95 border border-gray-200 backdrop-blur-sm transform hover:-translate-y-1 active:translate-y-0 animate-pulse-subtle hover:animate-none group"
        >
          <svg className="w-5 h-5 transition-transform duration-200 group-hover:rotate-3 group-active:rotate-6" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          <span className="transition-all duration-200 group-hover:font-semibold">Continue with Google</span>
        </Button>
      </div>

      {/* Copyright */}
      <div className="absolute bottom-8 text-center text-xs text-gray-500 z-10">
        <p>©2025 Gerbang Astral</p>
        <p>All rights reserved</p>
      </div>
    </div>
  );
}
