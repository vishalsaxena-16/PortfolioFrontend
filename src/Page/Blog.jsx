// import React, { useEffect, useRef, useState } from "react";
// import { FaArrowRight, FaTimes } from "react-icons/fa";
// import { gsap } from "gsap";
// import { useGSAP } from "@gsap/react";
// import { ScrollTrigger } from "gsap/all";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import Banner from "./Banner";

// gsap.registerPlugin(ScrollTrigger);

// const PAGE_SIZE = 9;

// const getContentSnippet = (html = "", limit = 100) => {
//   if (!html) return "";

//   const text = html
//     .replace(/<[^>]+>/g, " ")
//     .replace(/\s+/g, " ")
//     .trim();

//   if (!text.length) {
//     return "";
//   }

//   return text.length > limit ? `${text.slice(0, limit)}...` : text;
// };

// const resolveBlogPath = (blog) => {
//   if (!blog) return "/services";
//   if (blog.slug) return `/services/${blog.slug}`;
//   if (blog.id) return `/services/${blog.id}`;
//   return "/services";
// };

// const BlogItem = ({ blog, index, currentCategory }) => {
//   const { title, bannerTitle, content, imageUrl, bannerImageUrl, bannerDescription } = blog;
//   const blogRef = useRef(null);
//   const navigate = useNavigate();

//   const handleViewMore = () => {
//     navigate(resolveBlogPath(blog), { 
//       state: { 
//         category: currentCategory
//       } 
//     });
//   };

//   useGSAP(() => {
//     if (!blogRef.current) return;

//     gsap.fromTo(
//       blogRef.current,
//       { opacity: 0, y: 50 },
//       {
//         opacity: 1,
//         y: 0,
//         duration: 0.8,
//         ease: "power2.out",
//         scrollTrigger: {
//           trigger: blogRef.current,
//           start: "top 85%",
//           toggleActions: "play none none reverse",
//         },
//       }
//     );
//   }, [index]);

//   const displayImage = imageUrl || bannerImageUrl;
//   const displayTitle = title || bannerTitle || "Untitled Blog";
//   const displayDescription = getContentSnippet(content) || getContentSnippet(bannerDescription) || "No description available";

//   return (
//     <article
//       ref={blogRef}
//       className="flex flex-col bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group"
//     >
//       <div className="h-48 overflow-hidden relative">
//         {displayImage ? (
//           <img
//             src={displayImage}
//             alt={displayTitle}
//             className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
//           />
//         ) : (
//           <div className="h-full w-full bg-linear-to-br from-gray-100 to-gray-200 flex items-center justify-center">
//             <span className="text-gray-400 text-sm">No Image</span>
//           </div>
//         )}
//         <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
//       </div>
//       <div className="flex flex-col grow p-6">
//         <div className="grow">
//           <h4 className="font-bold text-xl mb-3 text-gray-800 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
//             {displayTitle}
//           </h4>

//           <div className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
//             {displayDescription}
//           </div>
//         </div>

//         <button
//           type="button"
//           onClick={handleViewMore}
//           className="inline-flex cursor-pointer items-center gap-2 bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-lg text-base font-medium transition-all duration-200 transform group-hover:translate-x-1 shadow-md hover:shadow-lg"
//         >
//           Learn More
//           <FaArrowRight className="text-sm transition-transform duration-200 group-hover:translate-x-1" />
//         </button>
//       </div>
//     </article>
//   );
// };

// const BlogListItem = ({ blog, currentCategory }) => {
//   const { title, bannerTitle, content, imageUrl, bannerImageUrl, bannerDescription } = blog;
//   const listRef = useRef(null);
//   const navigate = useNavigate();

//   const handleViewMore = () => {
//     navigate(resolveBlogPath(blog), { 
//       state: { 
//         category: currentCategory
//       } 
//     });
//   };

//   useGSAP(() => {
//     if (!listRef.current) return;

//     gsap.fromTo(
//       listRef.current,
//       { opacity: 0, y: 30 },
//       {
//         opacity: 1,
//         y: 0,
//         duration: 0.8,
//         ease: "power2.out",
//         scrollTrigger: {
//           trigger: listRef.current,
//           start: "top 85%",
//           toggleActions: "play none none reverse",
//         },
//       }
//     );
//   }, []);

//   const displayImage = imageUrl || bannerImageUrl;
//   const displayTitle = title || bannerTitle || "Untitled Blog";
//   const displayDescription = getContentSnippet(content, 120) || getContentSnippet(bannerDescription, 120) || "No description available";

//   return (
//     <article
//       ref={listRef}
//       className="flex flex-col md:flex-row gap-6 p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group"
//     >
//       <div className="md:w-56 w-full h-48 md:h-auto overflow-hidden rounded-lg">
//         {displayImage ? (
//           <img
//             src={displayImage}
//             alt={displayTitle}
//             className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
//           />
//         ) : (
//           <div className="h-full w-full bg-linear-to-br from-gray-100 to-gray-200 flex items-center justify-center">
//             <span className="text-gray-400 text-sm">No Image</span>
//           </div>
//         )}
//       </div>
//       <div className="flex flex-1 flex-col">
//         <h4 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-blue-600 transition-colors duration-200">
//           {displayTitle}
//         </h4>

//         <p className="text-gray-600 text-base leading-relaxed mb-6 grow line-clamp-3">
//           {displayDescription}
//         </p>

//         <button
//           type="button"
//           onClick={handleViewMore}
//           className="inline-flex w-fit cursor-pointer items-center gap-2 bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-lg text-base font-medium transition-all duration-200 transform hover:translate-x-1 shadow-md hover:shadow-lg"
//         >
//           Learn More
//           <FaArrowRight className="text-sm transition-transform duration-200 group-hover:translate-x-1" />
//         </button>
//       </div>
//     </article>
//   );
// };

// const Blog5 = () => {
//   const [blogs, setBlogs] = useState([]);
//   const [pagination, setPagination] = useState({
//     currentPage: 1,
//     totalPages: 1,
//     totalItems: 0,
//   });
//   const [currentPage, setCurrentPage] = useState(1);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [activeSearch, setActiveSearch] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [showFilters, setShowFilters] = useState(false);
//   const [sortBy, setSortBy] = useState("newest");
//   const [activeCategory, setActiveCategory] = useState("ALL");
//   const navigate = useNavigate();

//   // Category URLs mapping - REMOVED "ALL" from category URLs
//   const categoryUrls = {
//     "E-Commerce & Services": "/services/top-web-development-companies-india",
//     "Real Estate & Property Solutions": "/services/top-real-estate-property-companies-india",
//     "HRMS & Employee Systems": "/services/top-hrms-employee-systems-companies-india",
//     "Education & ERP": "/services/top-education-erp-companies-india",
//     "Healthcare & Wellness": "/services/top-healthcare-companies-india",
//     "Custom Software Development": "/services/top-custom-software-development-companies-india",
//   };

//   useEffect(() => {
//     const fetchData = async () => {
//       setIsLoading(true);
//       setError("");

//       try {
//         const response = await axios.get(
//           `${import.meta.env.VITE_API_URL}/blogs`,
//           {
//             params: {
//               page: currentPage,
//               limit: PAGE_SIZE,
//               search: activeSearch,
//               sort: sortBy,
//             },
//             withCredentials: true,
//           }
//         );

//         const { data = [], pagination: paginationMeta } = response.data || {};

//         const filteredBlogs = data.filter(blog =>
//           blog && (blog.title || blog.bannerTitle)
//         );

//         setBlogs(filteredBlogs);
//         setPagination({
//           currentPage: paginationMeta?.currentPage || currentPage,
//           totalPages: paginationMeta?.totalPages || 1,
//           totalItems: paginationMeta?.totalItems || filteredBlogs.length,
//         });
//       } catch (err) {
//         setError("Failed to load blogs. Please try again.");
//         setBlogs([]);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchData();
//   }, [currentPage, activeSearch, sortBy]);

//   const handleSearchSubmit = (event) => {
//     event.preventDefault();
//     setCurrentPage(1);
//     setActiveSearch(searchTerm.trim());
//   };

//   const handleResetSearch = () => {
//     setSearchTerm("");
//     setActiveSearch("");
//     setCurrentPage(1);
//   };

//   const handlePageChange = (page) => {
//     if (page < 1 || page > pagination.totalPages || page === currentPage) {
//       return;
//     }
//     setCurrentPage(page);
//   };

//   const handleSortChange = (sortType) => {
//     setSortBy(sortType);
//     setCurrentPage(1);
//   };

//   const handleCategoryClick = (category) => {
//     setActiveCategory(category);

//     // If "ALL" is clicked, stay on current page with filtered view
//     if (category === "ALL") {
//       // Just filter locally if needed, or fetch from API with category filter
//       console.log(`Filter by ALL categories`);
//       return;
//     }

//     // For specific categories, navigate to their page
//     if (categoryUrls[category]) {
//       navigate(categoryUrls[category]);
//     }
//   };

//   const gridBlogs = blogs.slice(0, 3);
//   const listBlogs = blogs.slice(3);
//   const pageNumbers = Array.from(
//     { length: pagination.totalPages },
//     (_, index) => index + 1
//   );

//   const categories = [
//     "ALL",
//     "E-Commerce & Services",
//     "Real Estate & Property Solutions",
//     "HRMS & Employee Systems",
//     "Education & ERP",
//     "Healthcare & Wellness",
//     "Custom Software Development",
//   ];

//   return (
//     <>
//       <Banner
//         searchTerm={searchTerm}
//         setSearchTerm={setSearchTerm}
//         handleSearchSubmit={handleSearchSubmit}
//         handleResetSearch={handleResetSearch}
//         showFilters={showFilters}
//         setShowFilters={setShowFilters}
//         activeSearch={activeSearch}
//       />

//       {showFilters && (
//         <div className="bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-lg">
//           <div className="container mx-auto px-4 md:px-8 py-6">
//             <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
//               <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
//                 <span className="text-gray-700 font-semibold text-lg whitespace-nowrap">Sort by:</span>
//                 <div className="flex flex-wrap gap-3">
//                   <button
//                     onClick={() => handleSortChange("newest")}
//                     className={`px-6 py-3 rounded-xl transition-all duration-200 border ${sortBy === "newest"
//                         ? "bg-blue-600 text-white border-blue-600 shadow-md"
//                         : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400"
//                       }`}
//                   >
//                     Newest First
//                   </button>
//                   <button
//                     onClick={() => handleSortChange("oldest")}
//                     className={`px-6 py-3 rounded-xl transition-all duration-200 border ${sortBy === "oldest"
//                         ? "bg-blue-600 text-white border-blue-600 shadow-md"
//                         : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400"
//                       }`}
//                   >
//                     Oldest First
//                   </button>
//                 </div>
//               </div>

//               <div className="text-sm text-gray-600 bg-gray-50 px-4 py-2 rounded-lg border">
//                 Showing {blogs.length} of {pagination.totalItems} articles
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       <div className="w-full bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
//         <div className="container mx-auto px-4 md:px-8">
//           <div className="flex flex-wrap items-center gap-3 py-4 justify-center md:justify-start overflow-x-auto">
//             {categories.map((category, index) => (
//               <button
//                 key={index}
//                 onClick={() => handleCategoryClick(category)}
//                 className={`
//                   whitespace-nowrap px-5 py-3 rounded-xl font-medium transition-all duration-200 border transform hover:scale-105
//                   ${activeCategory === category
//                     ? "bg-linear-to-r from-blue-600 to-purple-600 text-white border-transparent shadow-md"
//                     : "text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400"
//                   }
//                 `}
//               >
//                 {category}
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>

//       <section className="py-16 md:py-20 bg-linear-to-b from-gray-50 to-white">
//         <div className="container mx-auto px-4 md:px-8">
//           {isLoading && (
//             <div className="text-center py-16">
//               <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-600"></div>
//               <p className="text-gray-600 mt-4 text-lg">Loading blogs...</p>
//             </div>
//           )}

//           {!isLoading && error && (
//             <div className="text-center py-16">
//               <p className="text-red-600 bg-red-50 py-6 px-8 rounded-xl border border-red-200 text-lg max-w-md mx-auto">
//                 {error}
//               </p>
//             </div>
//           )}

//           {!isLoading && !error && blogs.length === 0 && (
//             <div className="text-center py-16">
//               <div className="max-w-md mx-auto">
//                 <div className="text-6xl mb-4">🔍</div>
//                 <p className="text-gray-600 bg-gray-50 py-6 px-8 rounded-xl border border-gray-200 text-lg">
//                   {activeSearch
//                     ? "No articles found matching your search. Try different keywords."
//                     : "No articles available at the moment."
//                   }
//                 </p>
//               </div>
//             </div>
//           )}

//           {!isLoading && !error && blogs.length > 0 && (
//             <>
//               {gridBlogs.length > 0 && (
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
//                   {gridBlogs.map((blog, index) => (
//                     <BlogItem
//                       blog={blog}
//                       index={index}
//                       key={blog.id || blog.slug || index}
//                       currentCategory={activeCategory} // Pass current category
//                     />
//                   ))}
//                 </div>
//               )}

//               {listBlogs.length > 0 && (
//                 <div className="space-y-8">
//                   {listBlogs.map((blog, index) => (
//                     <BlogListItem
//                       blog={blog}
//                       key={blog.id || blog.slug || `list-${index}`}
//                       currentCategory={activeCategory} // Pass current category
//                     />
//                   ))}
//                 </div>
//               )}
//             </>
//           )}

//           {!isLoading && pagination.totalPages > 1 && (
//             <div className="mt-16 flex flex-wrap items-center justify-center gap-3">
//               <button
//                 onClick={() => handlePageChange(currentPage - 1)}
//                 disabled={currentPage === 1}
//                 className="flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105"
//               >
//                 Previous
//               </button>

//               {pageNumbers.map((pageNumber) => (
//                 <button
//                   key={`page-${pageNumber}`}
//                   onClick={() => handlePageChange(pageNumber)}
//                   className={`px-5 py-3 rounded-xl transition-all duration-200 transform hover:scale-105 ${pageNumber === currentPage
//                       ? "bg-linear-to-r from-blue-600 to-purple-600 text-white shadow-md"
//                       : "border border-gray-300 text-gray-700 hover:bg-gray-50"
//                     }`}
//                 >
//                   {pageNumber}
//                 </button>
//               ))}

//               <button
//                 onClick={() => handlePageChange(currentPage + 1)}
//                 disabled={currentPage === pagination.totalPages}
//                 className="flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105"
//               >
//                 Next
//               </button>
//             </div>
//           )}
//         </div>
//       </section>
//     </>
//   );
// };

// export default Blog5;

import React, { useEffect, useRef, useState } from "react";
import { FaArrowRight, FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Banner from "./Banner";

gsap.registerPlugin(ScrollTrigger);

const PAGE_SIZE = 9;

const getContentSnippet = (html = "", limit = 100) => {
  if (!html) return "";

  const text = html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!text.length) {
    return "";
  }

  return text.length > limit ? `${text.slice(0, limit)}...` : text;
};

const resolveBlogPath = (blog) => {
  if (!blog) return "/services";
  if (blog.slug) return `/services/${blog.slug}`;
  if (blog.id) return `/services/${blog.id}`;
  return "/services";
};

const BlogItem = ({ blog, index, currentCategory }) => {
  const { title, bannerTitle, content, imageUrl, bannerImageUrl, bannerDescription } = blog;
  const blogRef = useRef(null);
  const navigate = useNavigate();

  const handleViewMore = () => {
    navigate(resolveBlogPath(blog), {
      state: {
        category: currentCategory
      }
    });
  };

  useGSAP(() => {
    if (!blogRef.current) return;

    gsap.fromTo(
      blogRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: blogRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, [index]);

  const displayImage = imageUrl || bannerImageUrl;
  const displayTitle = title || bannerTitle || "Untitled Blog";
  const displayDescription = getContentSnippet(content) || getContentSnippet(bannerDescription) || "No description available";

  return (
    <article
      ref={blogRef}
      className="flex flex-col bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group h-full"
    >
      <div className="h-48 sm:h-56 md:h-48 overflow-hidden relative">
        {displayImage ? (
          <img
            src={displayImage}
            alt={displayTitle}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
            <span className="text-gray-400 text-sm">No Image</span>
          </div>
        )}
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
      </div>
      <div className="flex flex-col flex-grow p-4 sm:p-6">
        <div className="flex-grow">
          <h4 className="font-bold text-lg sm:text-xl mb-2 sm:mb-3 text-gray-800 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
            {displayTitle}
          </h4>

          <div className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4 line-clamp-3">
            {displayDescription}
          </div>
        </div>

        <button
          type="button"
          onClick={handleViewMore}
          className="inline-flex cursor-pointer items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg text-sm sm:text-base font-medium transition-all duration-200 transform group-hover:translate-x-1 shadow-md hover:shadow-lg w-full sm:w-auto"
        >
          Learn More
          <FaArrowRight className="text-xs sm:text-sm transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>
    </article>
  );
};

const BlogListItem = ({ blog, currentCategory }) => {
  const { title, bannerTitle, content, imageUrl, bannerImageUrl, bannerDescription } = blog;
  const listRef = useRef(null);
  const navigate = useNavigate();

  const handleViewMore = () => {
    navigate(resolveBlogPath(blog), {
      state: {
        category: currentCategory
      }
    });
  };

  useGSAP(() => {
    if (!listRef.current) return;

    gsap.fromTo(
      listRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: listRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  const displayImage = imageUrl || bannerImageUrl;
  const displayTitle = title || bannerTitle || "Untitled Blog";
  const displayDescription = getContentSnippet(content, 120) || getContentSnippet(bannerDescription, 120) || "No description available";

  return (
    <article
      ref={listRef}
      className="flex flex-col md:flex-row gap-4 sm:gap-6 p-4 sm:p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group"
    >
      <div className="md:w-56 w-full h-48 sm:h-56 md:h-auto overflow-hidden rounded-lg flex-shrink-0">
        {displayImage ? (
          <img
            src={displayImage}
            alt={displayTitle}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
            <span className="text-gray-400 text-sm">No Image</span>
          </div>
        )}
      </div>
      <div className="flex flex-col flex-1">
        <h4 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4 group-hover:text-blue-600 transition-colors duration-200">
          {displayTitle}
        </h4>

        <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4 sm:mb-6 flex-grow line-clamp-2 sm:line-clamp-3">
          {displayDescription}
        </p>

        <button
          type="button"
          onClick={handleViewMore}
          className="inline-flex w-full sm:w-fit cursor-pointer items-center justify-center sm:justify-start gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg text-sm sm:text-base font-medium transition-all duration-200 transform hover:translate-x-1 shadow-md hover:shadow-lg"
        >
          Learn More
          <FaArrowRight className="text-xs sm:text-sm transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>
    </article>
  );
};

const Blog5 = () => {
  const [blogs, setBlogs] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeSearch, setActiveSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("newest");
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [scrollPosition, setScrollPosition] = useState(0);
  const categoriesRef = useRef(null);
  const navigate = useNavigate();

  // Category URLs mapping
  const categoryUrls = {
    "E-Commerce & Services": "/services/top-web-development-companies-india",
    "Real Estate & Property Solutions": "/services/top-real-estate-property-companies-india",
    "HRMS & Employee Systems": "/services/top-hrms-employee-systems-companies-india",
    "Education & ERP": "/services/top-education-erp-companies-india",
    "Healthcare & Wellness": "/services/top-healthcare-companies-india",
    "Custom Software Development": "/services/top-custom-software-development-companies-india",
  };

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError("");

      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/blogs`,
          {
            params: {
              page: currentPage,
              limit: PAGE_SIZE,
              search: activeSearch,
              sort: sortBy,
            },
            withCredentials: true,
          }
        );

        const { data = [], pagination: paginationMeta } = response.data || {};

        const filteredBlogs = data.filter(blog =>
          blog && (blog.title || blog.bannerTitle)
        );

        setBlogs(filteredBlogs);
        setPagination({
          currentPage: paginationMeta?.currentPage || currentPage,
          totalPages: paginationMeta?.totalPages || 1,
          totalItems: paginationMeta?.totalItems || filteredBlogs.length,
        });
      } catch (err) {
        setError("Failed to load blogs. Please try again.");
        setBlogs([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [currentPage, activeSearch, sortBy]);

  // Horizontal scroll for categories
  useEffect(() => {
    if (categoriesRef.current) {
      categoriesRef.current.scrollLeft = scrollPosition;
    }
  }, [scrollPosition]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    setCurrentPage(1);
    setActiveSearch(searchTerm.trim());
  };

  const handleResetSearch = () => {
    setSearchTerm("");
    setActiveSearch("");
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > pagination.totalPages || page === currentPage) {
      return;
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSortChange = (sortType) => {
    setSortBy(sortType);
    setCurrentPage(1);
  };

  const handleCategoryClick = (category) => {
    setActiveCategory(category);

    if (category === "ALL") {
      console.log(`Filter by ALL categories`);
      return;
    }

    if (categoryUrls[category]) {
      navigate(categoryUrls[category]);
    }
  };

  const handleScrollLeft = () => {
    if (categoriesRef.current) {
      const newScroll = scrollPosition - 200;
      setScrollPosition(Math.max(0, newScroll));
    }
  };

  const handleScrollRight = () => {
    if (categoriesRef.current) {
      const maxScroll = categoriesRef.current.scrollWidth - categoriesRef.current.clientWidth;
      const newScroll = scrollPosition + 200;
      setScrollPosition(Math.min(maxScroll, newScroll));
    }
  };

  const gridBlogs = blogs.slice(0, 3);
  const listBlogs = blogs.slice(3);
  const pageNumbers = Array.from(
    { length: pagination.totalPages },
    (_, index) => index + 1
  );

  const categories = [
    "ALL",
    "E-Commerce & Services",
    "Real Estate & Property Solutions",
    "HRMS & Employee Systems",
    "Education & ERP",
    "Healthcare & Wellness",
    "Custom Software Development",
  ];

  return (
    <>
      <Banner
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        handleSearchSubmit={handleSearchSubmit}
        handleResetSearch={handleResetSearch}
        showFilters={showFilters}
        setShowFilters={setShowFilters}
        activeSearch={activeSearch}
      />

      {showFilters && (
        <div className="bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-lg">
          <div className="container mx-auto px-4 sm:px-6 md:px-8 py-4 sm:py-6">
            <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 items-start lg:items-center justify-between">
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start sm:items-center w-full sm:w-auto">
                <span className="text-gray-700 font-semibold text-base sm:text-lg whitespace-nowrap">Sort by:</span>
                <div className="flex flex-wrap gap-2 sm:gap-3 w-full sm:w-auto">
                  <button
                    onClick={() => handleSortChange("newest")}
                    className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl transition-all duration-200 border text-sm sm:text-base ${sortBy === "newest"
                      ? "bg-blue-600 text-white border-blue-600 shadow-md"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400"
                      } flex-1 sm:flex-none`}
                  >
                    Newest First
                  </button>
                  <button
                    onClick={() => handleSortChange("oldest")}
                    className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl transition-all duration-200 border text-sm sm:text-base ${sortBy === "oldest"
                      ? "bg-blue-600 text-white border-blue-600 shadow-md"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400"
                      } flex-1 sm:flex-none`}
                  >
                    Oldest First
                  </button>
                </div>
              </div>

              <div className="text-xs sm:text-sm text-gray-600 bg-gray-50 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg border w-full sm:w-auto text-center sm:text-left">
                Showing {blogs.length} of {pagination.totalItems} articles
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Scrollable Categories Bar - FIXED VERSION */}
      <div className="w-full bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
        <div className="relative">
          {/* Left Scroll Button */}
          <button
            onClick={handleScrollLeft}
            className="absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-white to-transparent z-20 flex items-center justify-center"
            aria-label="Scroll left"
          >
            <FaChevronLeft className="text-gray-600 text-lg" />
          </button>

          {/* Right Scroll Button */}
          <button
            onClick={handleScrollRight}
            className="absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-white to-transparent z-20 flex items-center justify-center"
            aria-label="Scroll right"
          >
            <FaChevronRight className="text-gray-600 text-lg" />
          </button>

          {/* Categories Container */}
          <div className="overflow-x-hidden">
            <div
              ref={categoriesRef}
              className="flex gap-2 sm:gap-3 py-3 px-10 overflow-x-auto scroll-smooth no-scrollbar"
              style={{
                scrollBehavior: 'smooth',
                WebkitOverflowScrolling: 'touch'
              }}
            >
              {categories.map((category, index) => (
                <button
                  key={index}
                  onClick={() => handleCategoryClick(category)}
                  className={`
                    whitespace-nowrap px-4 py-2 rounded-lg font-medium transition-all duration-200 border flex-shrink-0
                    ${activeCategory === category
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white border-transparent shadow-md"
                      : "text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400"
                    }
                    text-sm sm:text-base
                  `}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Add this CSS for hiding scrollbar */}
      <style jsx>{`
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-b from-gray-50 to-white min-h-screen">
        <div className="container mx-auto px-4 sm:px-6 md:px-8">
          {isLoading && (
            <div className="text-center py-12 sm:py-16">
              <div className="inline-block animate-spin rounded-full h-12 w-12 sm:h-16 sm:w-16 border-t-2 border-b-2 border-blue-600"></div>
              <p className="text-gray-600 mt-4 text-base sm:text-lg">Loading blogs...</p>
            </div>
          )}

          {!isLoading && error && (
            <div className="text-center py-12 sm:py-16">
              <p className="text-red-600 bg-red-50 py-4 sm:py-6 px-6 sm:px-8 rounded-xl border border-red-200 text-sm sm:text-lg max-w-md mx-auto">
                {error}
              </p>
            </div>
          )}

          {!isLoading && !error && blogs.length === 0 && (
            <div className="text-center py-12 sm:py-16">
              <div className="max-w-md mx-auto">
                <div className="text-4xl sm:text-6xl mb-3 sm:mb-4">🔍</div>
                <p className="text-gray-600 bg-gray-50 py-4 sm:py-6 px-6 sm:px-8 rounded-xl border border-gray-200 text-sm sm:text-lg">
                  {activeSearch
                    ? "No articles found matching your search. Try different keywords."
                    : "No articles available at the moment."
                  }
                </p>
                {activeSearch && (
                  <button
                    onClick={handleResetSearch}
                    className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                  >
                    Clear Search
                  </button>
                )}
              </div>
            </div>
          )}

          {!isLoading && !error && blogs.length > 0 && (
            <>
              {gridBlogs.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12 md:mb-16">
                  {gridBlogs.map((blog, index) => (
                    <BlogItem
                      blog={blog}
                      index={index}
                      key={blog.id || blog.slug || index}
                      currentCategory={activeCategory}
                    />
                  ))}
                </div>
              )}

              {listBlogs.length > 0 && (
                <div className="space-y-4 sm:space-y-6 md:space-y-8">
                  {listBlogs.map((blog, index) => (
                    <BlogListItem
                      blog={blog}
                      key={blog.id || blog.slug || `list-${index}`}
                      currentCategory={activeCategory}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {!isLoading && pagination.totalPages > 1 && (
            <div className="mt-8 sm:mt-12 md:mt-16 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="flex items-center gap-1 sm:gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 text-sm sm:text-base"
              >
                Previous
              </button>

              {pageNumbers.map((pageNumber) => (
                <button
                  key={`page-${pageNumber}`}
                  onClick={() => handlePageChange(pageNumber)}
                  className={`px-3 sm:px-4 md:px-5 py-2 sm:py-3 rounded-lg sm:rounded-xl transition-all duration-200 transform hover:scale-105 text-sm sm:text-base ${pageNumber === currentPage
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md"
                    : "border border-gray-300 text-gray-700 hover:bg-gray-50"
                    }`}
                >
                  {pageNumber}
                </button>
              ))}

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === pagination.totalPages}
                className="flex items-center gap-1 sm:gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 text-sm sm:text-base"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Blog5;