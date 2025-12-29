// import React, { useState } from "react";

// export default function DetailBlogHeader({ title, backgroundImage, bannerDescription }) {
//   const headerImage = backgroundImage || FALLBACK_IMAGE;
//   const description = bannerDescription || "";
//   const [expanded, setExpanded] = useState(false);

//   const shortDescription = description.length > 160
//     ? description.slice(0, 160) + "..."
//     : description;

//   return (
//     <section className="relative">
//       {/* Background Image */}
//       <div
//         className="relative flex items-center justify-between min-h-[40vh] md:min-h-[45vh] lg:min-h-[60vh] px-6 md:px-12 lg:px-20 overflow-hidden"
//         style={{
//           backgroundImage: `url(${headerImage})`,
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//         }}
//       >
//         {/* Gradient Overlay */}
//         <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/60 to-transparent" />

//         {/* Content */}
//         <div className="relative z-10 flex flex-col md:flex-row w-full gap-2 items-start md:items-center justify-between">
//           {/* Left: Title */}
//           <div className="w-full md:w-1/2">
//             <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight 
//   bg-linear-to-r from-blue-900 via-blue-400 to-blue-200 
//   text-transparent bg-clip-text">
//               {title}
//             </h1>
//           </div>

//           {/* Right: Description */}
//           <div className="w-full md:w-1/2 text-slate-100 md:text-lg leading-relaxed">
//             <p>
//               {expanded ? description : shortDescription}
//             </p>

//             {description.length > 160 && (
//               <button
//                 onClick={() => setExpanded(!expanded)}
//                 className="mt-3 text-sm font-medium text-blue-300 hover:text-blue-400 underline cursor-pointer"
//               >
//                 {expanded ? "Show Less" : "Read More"}
//               </button>
//             )}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import React, { useState } from "react";

// Fallback image in case backgroundImage is not provided
const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80";

export default function DetailBlogHeader({ title, backgroundImage, bannerDescription }) {
  const headerImage = backgroundImage || FALLBACK_IMAGE;
  const description = bannerDescription || "";
  const [expanded, setExpanded] = useState(false);

  const shortDescription = description.length > 120
    ? description.slice(0, 120) + "..."
    : description;

  return (
    <section className="relative">
      {/* Background Image */}
      <div
        className="relative flex items-center justify-center sm:justify-between min-h-[50vh] sm:min-h-[40vh] md:min-h-[45vh] lg:min-h-[60vh] px-4 sm:px-6 md:px-12 lg:px-20 overflow-hidden"
        style={{
          backgroundImage: `url(${headerImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Gradient Overlay - Responsive gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/50 sm:from-black/80 sm:via-black/60 sm:to-transparent" />

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 md:gap-8 items-start sm:items-center justify-between py-8 sm:py-12 md:py-16">

            {/* Left: Title */}
            <div className="w-full sm:w-1/2 lg:w-1/2">
              <h1 className="text-2xl xs:text-2.5xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-snug sm:leading-tight 
                bg-gradient-to-r from-blue-500 via-blue-400 to-blue-300 
                text-transparent bg-clip-text text-center sm:text-left mt-10 sm:mt-0 md:mt-0 lg:mt-0">
                {title}
              </h1>
            </div>

            {/* Right: Description */}
            <div className="w-full sm:w-1/2 lg:w-1/2 text-slate-100 text-sm sm:text-base md:text-lg leading-relaxed">
              <div className="bg-black/30 sm:bg-transparent backdrop-blur-sm sm:backdrop-blur-none p-3 sm:p-0 rounded-xl sm:rounded-none">
                <p className="text-slate-100">
                  {expanded ? description : shortDescription}
                </p>

                {description.length > 120 && (
                  <button
                    onClick={() => setExpanded(!expanded)}
                    className="mt-2 sm:mt-3 text-xs sm:text-sm font-medium text-blue-300 hover:text-blue-400 hover:underline cursor-pointer transition-all duration-200 flex items-center gap-1"
                  >
                    {expanded ? (
                      <>
                        Show Less
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7"></path>
                        </svg>
                      </>
                    ) : (
                      <>
                        Read More
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Gradient for better text visibility on mobile */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/60 to-transparent sm:hidden" />
      </div>
    </section>
  );
}