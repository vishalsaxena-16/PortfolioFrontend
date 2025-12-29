import React, { useEffect, useState } from "react";
import { gsap } from "gsap";

const Banner = ({
  heading = "Discover Our Services",
  subheading = "Explore the latest trends, expert opinions, and innovative ideas in technology and business",
  image = "https://t3.ftcdn.net/jpg/04/67/96/14/360_F_467961418_UnS1ZAwAqbvVVMKExxqUNi0MUFTEJI83.jpg" // Required - background image URL
}) => {
  // Aspect ratio ko 21:9 kar diya (widescreen) - height increase ke liye
  const [aspectRatio, setAspectRatio] = useState(21 / 9);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    gsap.fromTo(
      ".hero-heading",
      { y: -30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" }
    );
    gsap.fromTo(
      ".hero-subheading",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: "power2.out" }
    );
  }, []);

  const handleImageLoad = (e) => {
    const { naturalWidth, naturalHeight } = e.target;
    setAspectRatio(naturalWidth / naturalHeight);
    setIsLoading(false);
  };

  // Preload image
  useEffect(() => {
    if (!image) {
      setIsLoading(false);
      return;
    }
    
    const img = new Image();
    img.src = image;
    img.onload = () => setIsLoading(false);
    img.onerror = () => {
      console.error("Failed to load banner image:", image);
      setIsLoading(false);
    };
  }, [image]);

  if (isLoading) {
    return (
      <div className="w-full bg-gray-900">
        {/* Height increase - minHeight 600px kar diya */}
        <div 
          className="w-full flex items-center justify-center"
          style={{ aspectRatio: '21/9', minHeight: '560px' }}
        >
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
        </div>
      </div>
    );
  }

  return (
    <section className="w-full relative mt-0">
      <div
        className="relative w-full overflow-hidden"
        style={{ aspectRatio, minHeight: '560px' }} // Height increase yahan bhi
      >
        {/* Background Image - Required */}
        {image ? (
          <img
            src={image}
            alt={heading}
            onLoad={handleImageLoad}
            className="w-full h-full object-cover"
            loading="eager"
          />
        ) : (
          // Fallback if no image provided
          <div className="w-full h-full bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900"></div>
        )}

        {/* Text Overlay - LEFT SIDE */}
        <div className="absolute inset-0 flex items-center">
          <div className="w-full max-w-[1600px] mx-auto px-6 lg:px-12">
            <div className="max-w-2xl">
              {/* Main Heading - Font size bhi thoda bada kar diya */}
              <h1 className="hero-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                {heading}
              </h1>

              {/* Subheading - Font size increase */}
              {subheading && (
                <p className="hero-subheading text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed max-w-2xl">
                  {subheading}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;