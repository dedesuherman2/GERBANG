import { useState, useEffect } from "react";

const slides = [
  {
    image: "https://i.imgur.com/5vxGXi9.jpeg",
    title: "Featured Content",
    description: "Discover amazing stories"
  },
  {
    image: "https://i.imgur.com/UryhLUJ.jpeg",
    title: "Tech Talks", 
    description: "Latest tech discussions"
  },
  {
    image: "https://i.imgur.com/7ARxme2.jpeg",
    title: "Creator Studio",
    description: "Behind the scenes"
  },
  {
    image: "https://i.imgur.com/0htwQFr.jpeg",
    title: "Live Events",
    description: "Exclusive performances"
  },
  {
    image: "https://i.imgur.com/n156J4Z.jpeg",
    title: "Premium Content",
    description: "Exclusive shows and series"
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
    <div className="relative mb-6 -mx-4">
      <div className="slideshow-container relative h-80 overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
            data-testid={`slide-${index}`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <h3 className="text-2xl font-bold mb-2">{slide.title}</h3>
              <p className="text-base opacity-90">{slide.description}</p>
            </div>
          </div>
        ))}
        
        {/* Navigation Dots */}
        <div className="absolute bottom-8 right-8 flex space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? "bg-ga-red shadow-lg shadow-ga-red/50" 
                  : "bg-white/40 hover:bg-white/60"
              }`}
              data-testid={`dot-${index}`}
            />
          ))}
        </div>

        {/* Navigation arrows */}
        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
          data-testid="carousel-prev"
        >
          <i className="fas fa-chevron-left"></i>
        </button>
        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
          data-testid="carousel-next"
        >
          <i className="fas fa-chevron-right"></i>
        </button>
      </div>
    </div>
  );
}
