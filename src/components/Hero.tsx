import React, { useState, useEffect } from "react";
import type { Page } from "../../types";

const slides = [
  {
    imageUrl:
      "https://sixthdimension.shop/wp-content/smush-webp/2025/06/2dd66723-2a15-4485-8b28-eab366c32ece-2000x1333.jpeg.webp",
    title: "Effortless Style for Her",
    subtitle:
      "Discover timeless pieces designed for the modern woman. Quality essentials, crafted to last.",
    buttonText: "Shop The Collection",
    destination: "home" as Page,
  },
  {
    imageUrl:
      "https://sixthdimension.shop/wp-content/smush-webp/2025/06/c43e54eb-cf8e-428a-9f9a-a7dbf82d632c-2000x1333.jpeg.webp",
    title: "The Artist Collection",
    subtitle:
      "A unique collaboration with contemporary artists. Wearable art, limited edition.",
    buttonText: "Discover The Collection",
    destination: "artist-collection" as Page,
  },
  {
    imageUrl:
      "https://sixthdimension.shop/wp-content/smush-webp/2023/12/dd89338b-91e1-4a42-aca2-c640fc084d1e.jpeg.webp",
    title: "New Arrivals",
    subtitle: "Fresh looks have just landed. Be the first to see what's new.",
    buttonText: "See What's New",
    destination: "new-arrivals" as Page,
  },
];

interface HeroProps {
  onNavigate: (page: Page) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 7000); // Change slide every 7 seconds
    return () => clearTimeout(timer);
  }, [currentIndex]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className="relative bg-gray-900 h-[60vh] md:h-[80vh] overflow-hidden">
      {/* Background Images */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              className="w-full h-full object-cover"
              src={slide.imageUrl}
              alt={slide.title}
            />
            <div className="absolute inset-0 bg-gray-900 opacity-50" />
          </div>
        ))}
      </div>

      {/* Text Content */}
      <div className="relative h-full flex items-center justify-center z-10">
        <div
          key={currentIndex}
          className="max-w-7xl mx-auto text-center px-4 sm:px-6 lg:px-8 animate-fade-in-up"
        >
          <h1 className="text-4xl font-serif font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {slides[currentIndex].title}
          </h1>
          <p className="mt-6 max-w-lg mx-auto text-xl text-gray-200">
            {slides[currentIndex].subtitle}
          </p>
          <div className="mt-10">
            <button
              onClick={() => onNavigate(slides[currentIndex].destination)}
              className="inline-block bg-white text-gray-900 font-semibold py-3 px-8 border border-transparent rounded-md hover:bg-gray-100 transition duration-300"
            >
              {slides[currentIndex].buttonText}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center space-x-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`w-3 h-3 rounded-full transition-colors duration-300 ${
              index === currentIndex ? "bg-white" : "bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;
