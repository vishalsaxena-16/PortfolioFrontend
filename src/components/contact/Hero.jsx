// import { useState, useEffect } from "react";

// export default function Hero({ heading, image }) {
//     const [aspectRatio, setAspectRatio] = useState(16 / 9); // Default ratio
//     const [isLoading, setIsLoading] = useState(true);

//     // Handle image load to set aspect ratio dynamically
//     const handleImageLoad = (e) => {
//         const { naturalWidth, naturalHeight } = e.target;
//         setAspectRatio(naturalWidth / naturalHeight);
//         setIsLoading(false);
//     };

//     useEffect(() => {
//         // Preload image for smoother rendering
//         const img = new Image();
//         img.src = image;
//         img.onload = () => setIsLoading(false);
//     }, [image]);

//     if (isLoading) {
//         return (
//             <div
//                 className="w-full flex items-center justify-center"
//                 style={{ aspectRatio }}
//             >
//                 <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-900"></div>
//             </div>
//         );
//     }

//     return (
//         <section className="w-full relative mt-0 py-2 lg:py-0">
//             <div
//                 className="relative w-full overflow-hidden max-w-[1600px] mx-auto rounded-none"
//                 style={{ aspectRatio }}
//             >
//                 {/* Background Image */}
//                 <img
//                     src={image}
//                     alt={heading || "Hero Banner"}
//                     onLoad={handleImageLoad}
//                     className="w-full h-full object-cover"
//                     loading="eager"
//                 />
//             </div>
//         </section>
//     );
// }
import { useState, useEffect } from "react";

export default function SerciveHero({ heading, description, image }) {
  const [aspectRatio, setAspectRatio] = useState(16 / 7);
  const [isLoading, setIsLoading] = useState(true);

  const handleImageLoad = (e) => {
    const { naturalWidth, naturalHeight } = e.target;
    setAspectRatio(naturalWidth / naturalHeight);
    setIsLoading(false);
  };

  useEffect(() => {
    if (!image) {
      setIsLoading(false);
      return;
    }

    const img = new Image();
    img.src = image;
    img.onload = () => setIsLoading(false);
    img.onerror = () => setIsLoading(false);
  }, [image]);

  if (isLoading) {
    return (
      <div
        className="w-full flex items-center justify-center bg-gray-100"
        style={{ aspectRatio: '16/7', minHeight: '500px' }}
      >
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <section className="w-full relative mt-0 py-2 lg:py-0">
      <div
        className="relative w-full overflow-hidden max-w-[1600px] mx-auto"
        style={{
          aspectRatio,
          minHeight: '560px'
        }}
      >
        {/* Background Image */}
        <img
          src={image}
          alt={heading || "Hero Banner"}
          onLoad={handleImageLoad}
          className="w-full h-full object-cover"
          loading="eager"
        />

        {/* Text Overlay - LEFT SIDE */}
        <div className="absolute inset-0 flex items-center">
          <div className="w-full max-w-[1600px] mx-auto px-6 lg:px-12">
            <div className="max-w-2xl">
              {/* Heading */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
                {heading}
              </h1>

              {/* Contact us ke niche description - Jaisa aapne bataya tha */}
              <p className="text-base md:text-lg text-gray-200 mb-6 max-w-xl">
                Have questions or need assistance? We're here to help! Reach out to our team for expert guidance and support.
              </p>

              {/* Original description */}
              {description && (
                <p className="text-lg md:text-xl text-gray-200 leading-relaxed max-w-xl">
                  {description}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Optional: Dark overlay for better text readability */}
        {/* <div className="absolute inset-0 bg-black/30 pointer-events-none"></div> */}
      </div>
    </section>
  );
}