import { useState, useEffect } from "react";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=600",
    title: "Featured Content",
    description: "Discover amazing stories"
  },
  {
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=600",
    title: "Tech Talks",
    description: "Latest tech discussions"
  },
  {
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=600",
    title: "Creator Studio",
    description: "Behind the scenes"
  },
  {
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=600",
    title: "Live Events",
    description: "Exclusive performances"
  },
  {
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=600",
    title: "Podcasts",
    description: "Listen to great conversations"
  }
];

export default function ImageSlideshow() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative mb-6">
      <div className="slideshow-container relative h-64 overflow-hidden rounded-lg mx-4">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
            style={{
              background: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.7)), url('${slide.image}') center/cover`
            }}
            data-testid={`slide-${index}`}
          >
            <div className="absolute bottom-4 left-4 text-white">
              <h3 className="text-xl font-bold">{slide.title}</h3>
              <p className="text-sm opacity-90">{slide.description}</p>
            </div>
          </div>
        ))}
        
        {/* Navigation Dots */}
        <div className="absolute bottom-4 right-4 flex space-x-2">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 bg-white rounded-full transition-opacity ${
                index === currentSlide ? "opacity-100" : "opacity-50"
              }`}
              data-testid={`dot-${index}`}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
