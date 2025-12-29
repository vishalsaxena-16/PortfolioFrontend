import { useState, useEffect } from "react";

export default function HeroSection() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Image preload
    const img = new Image();
    img.src = '/Home/home-1.jpg';
    img.onload = () => setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div className="w-full h-[90vh] flex items-center justify-center bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    );
  }

  return (
    <section className="w-full relative">
      <div
        className="relative w-full min-h-[90vh] bg-cover bg-center"
        style={{ backgroundImage: `url('/Home/home-1.jpg')` }}
      >
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/40 to-transparent"></div>

        {/* Content - LEFT SIDE with half width */}
        <div className="relative h-full flex items-center">
          <div className="container mx-auto px-4 lg:px-8 mt-30">
            <div className="max-w-2xl"> {/* Half width max-w-2xl */}
              {/* Main Heading */}
              <h1 className="text-4xl md:text-3xl lg:text-5xl font-bold leading-tight text-white mb-4">
                Save Time Finding The Right{" "}
                <span className="text-blue-400">Agency Partner</span>
              </h1>

              {/* Description */}
              <p className="text-lg md:text-xl text-gray-200 leading-relaxed mb-8 max-w-xl">
                Share your requirements & we'll find the right service provider for your project
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}