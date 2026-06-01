"use client";
import { useState, useEffect } from "react";
import { useModal } from "@/context/ModalContext";

const slides = [
  {
    id: 1,
    title: "Secure & Professional E-Waste Management",
    description: "Certified recycling solutions for corporate businesses in Sri Lanka.",
    image: "/images/hero_ewaste_tech.webp",
  },
  {
    id: 2,
    title: "Protecting Your Data & The Environment",
    description: "100% compliant data destruction and eco-friendly processing.",
    image: "/images/hero_data_security.webp",
  },
  {
    id: 3,
    title: "Schedule Your Corporate Pickup Today",
    description: "Fast, reliable, and hassle-free collection from your premises.",
    image: "/images/hero_logistics.webp",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { openPickupModal } = useModal();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[600px] w-full overflow-hidden bg-gray-900">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${slide.image}')` }}
          />
          <div className="absolute inset-0 bg-black/60 dark:bg-black/70" />
          <div className="absolute inset-0 flex items-center justify-center text-center">
            <div className="max-w-4xl px-4 space-y-6 transform transition-all duration-700 translate-y-0 opacity-100">
              <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight drop-shadow-lg">
                {slide.title}
              </h1>
              <p className="text-lg md:text-2xl text-gray-200 drop-shadow">
                {slide.description}
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button 
                  onClick={openPickupModal}
                  className="px-8 py-3 rounded-md bg-primary-600 text-white font-medium hover:bg-primary-500 transition-colors shadow-lg hover:shadow-xl w-full sm:w-auto"
                >
                  Schedule a Pickup
                </button>
                <button className="px-8 py-3 rounded-md bg-white text-gray-900 font-medium hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl w-full sm:w-auto">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
      
      {/* Indicators */}
      <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-primary-500 w-8" : "bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
