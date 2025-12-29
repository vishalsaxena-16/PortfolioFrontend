// import React, { useEffect, useMemo, useState } from "react";
// import { useParams, useNavigate, useLocation } from "react-router-dom";
// import { FaExternalLinkAlt, FaCalendarAlt, FaArrowLeft, FaTags, FaRocket, FaChevronLeft, FaChevronRight, FaShoppingCart, FaHome, FaUsers, FaGraduationCap, FaHeartbeat, FaCode } from "react-icons/fa";
// import api from "../API/api";
// import { Helmet } from "react-helmet-async";
// import DetailBlogHeader from "../components/Blog/DetailBlogHeader";

// // ✅ stripHtml function
// const stripHtml = (html = "") => {
//   if (!html) return "";
//   return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
// };

// // ✅ Helper: Detect category from slug
// const detectCategoryFromSlug = (slug) => {
//   if (!slug) return "E-Commerce & Services";

//   const slugLower = slug.toLowerCase();

//   if (slugLower.includes('e-commerce') || slugLower.includes('web-development')) {
//     return "E-Commerce & Services";
//   } else if (slugLower.includes('real-estate') || slugLower.includes('property')) {
//     return "Real Estate & Property Solutions";
//   } else if (slugLower.includes('hrms') || slugLower.includes('employee')) {
//     return "HRMS & Employee Systems";
//   } else if (slugLower.includes('education') || slugLower.includes('erp')) {
//     return "Education & ERP";
//   } else if (slugLower.includes('healthcare') || slugLower.includes('wellness')) {
//     return "Healthcare & Wellness";
//   } else if (slugLower.includes('custom-software') || slugLower.includes('development')) {
//     return "Custom Software Development";
//   }

//   return "E-Commerce & Services"; // Default
// };

// // ✅ Limited Services with Arrow Navigation (WITHOUT "ALL")
// const LimitedServicesWithArrows = ({ activeCategory, onCategoryChange }) => {
//   const categories = [
//     { 
//       name: "E-Commerce & Services", 
//       icon: FaShoppingCart, 
//       color: "from-blue-500 to-blue-700",
//     },
//     { 
//       name: "Real Estate & Property Solutions", 
//       icon: FaHome, 
//       color: "from-green-500 to-green-700",
//     },
//     { 
//       name: "HRMS & Employee Systems", 
//       icon: FaUsers, 
//       color: "from-purple-500 to-purple-700",
//     },
//     { 
//       name: "Education & ERP", 
//       icon: FaGraduationCap, 
//       color: "from-orange-500 to-orange-700",
//     },
//     { 
//       name: "Healthcare & Wellness", 
//       icon: FaHeartbeat, 
//       color: "from-red-500 to-red-700",
//     },
//     { 
//       name: "Custom Software Development", 
//       icon: FaCode, 
//       color: "from-indigo-500 to-indigo-700",
//     },
//   ];

//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [visibleCount, setVisibleCount] = useState(4);

//   // Calculate visible categories based on screen size
//   useEffect(() => {
//     const updateVisibleCount = () => {
//       if (window.innerWidth >= 1280) {
//         setVisibleCount(5);
//       } else if (window.innerWidth >= 1024) {
//         setVisibleCount(4);
//       } else if (window.innerWidth >= 768) {
//         setVisibleCount(3);
//       } else {
//         setVisibleCount(2);
//       }
//     };

//     updateVisibleCount();
//     window.addEventListener('resize', updateVisibleCount);
//     return () => window.removeEventListener('resize', updateVisibleCount);
//   }, []);

//   // Find current category index
//   useEffect(() => {
//     const index = categories.findIndex(cat => cat.name === activeCategory);
//     if (index !== -1) {
//       setCurrentIndex(index);
//     }
//   }, [activeCategory]);

//   const handlePrevious = () => {
//     const prevIndex = (currentIndex - 1 + categories.length) % categories.length;
//     setCurrentIndex(prevIndex);
//     onCategoryChange(categories[prevIndex].name);
//   };

//   const handleNext = () => {
//     const nextIndex = (currentIndex + 1) % categories.length;
//     setCurrentIndex(nextIndex);
//     onCategoryChange(categories[nextIndex].name);
//   };

//   // Get visible categories
//   const getVisibleCategories = () => {
//     const startIndex = currentIndex;
//     const visibleCategories = [];

//     for (let i = 0; i < visibleCount; i++) {
//       const index = (startIndex + i) % categories.length;
//       visibleCategories.push(categories[index]);
//     }

//     return visibleCategories;
//   };

//   const visibleCategories = getVisibleCategories();

//   return (
//     <div className="bg-linear-to-r from-gray-50 to-blue-50 border-b border-gray-200 sticky top-0 z-30 shadow-lg">
//       <div className="max-w-7xl mx-auto px-4">
//         <div className="flex items-center justify-between py-4">
//           {/* Left Arrow */}
//           <button
//             onClick={handlePrevious}
//             className="flex items-center justify-center w-12 h-12 bg-white text-gray-600 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all duration-300 border border-gray-200 shadow-lg hover:shadow-xl shrink-0"
//             title="Previous Category"
//           >
//             <FaChevronLeft className="text-xl" />
//           </button>

//           {/* Limited Visible Categories */}
//           <div className="flex-1 mx-4">
//             <div className="flex items-center justify-center gap-3">
//               {visibleCategories.map((category, index) => {
//                 const IconComponent = category.icon;
//                 const isActive = category.name === activeCategory;

//                 return (
//                   <button
//                     key={index}
//                     onClick={() => {
//                       const categoryIndex = categories.findIndex(cat => cat.name === category.name);
//                       setCurrentIndex(categoryIndex);
//                       onCategoryChange(category.name);
//                     }}
//                     className={`flex items-center gap-3 px-5 py-3 rounded-xl whitespace-nowrap transition-all duration-300 transform hover:scale-105 border-2 flex-1 max-w-[200px] min-w-0 ${
//                       isActive
//                         ? `bg-linear-to-r ${category.color} text-white border-transparent shadow-xl scale-105`
//                         : `bg-white text-gray-700 border-gray-200 hover:bg-linear-to-r hover:${category.color} hover:text-white hover:border-transparent hover:shadow-lg`
//                     }`}
//                   >
//                     <IconComponent className="text-lg shrink-0" />
//                     <span className="font-semibold text-sm truncate">{category.name}</span>
//                   </button>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Right Arrow */}
//           <button
//             onClick={handleNext}
//             className="flex items-center justify-center w-12 h-12 bg-white text-gray-600 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all duration-300 border border-gray-200 shadow-lg hover:shadow-xl shrink-0"
//             title="Next Category"
//           >
//             <FaChevronRight className="text-xl" />
//           </button>
//         </div>

//         {/* Progress Indicator */}
//         <div className="flex justify-center gap-1.5 pb-3">
//           {categories.map((_, index) => (
//             <button
//               key={index}
//               onClick={() => {
//                 setCurrentIndex(index);
//                 onCategoryChange(categories[index].name);
//               }}
//               className={`w-2 h-2 rounded-full transition-all duration-300 ${
//                 index === currentIndex 
//                   ? 'bg-blue-600 w-6' 
//                   : 'bg-gray-300 hover:bg-gray-400'
//               }`}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// // ✅ Context Aware Back Button
// const ContextAwareBackButton = ({ currentCategory }) => {
//   const navigate = useNavigate();
//   const categoryIcons = {
//     "E-Commerce & Services": FaShoppingCart,
//     "Real Estate & Property Solutions": FaHome,
//     "HRMS & Employee Systems": FaUsers,
//     "Education & ERP": FaGraduationCap,
//     "Healthcare & Wellness": FaHeartbeat,
//     "Custom Software Development": FaCode,
//   };

//   const IconComponent = categoryIcons[currentCategory] || FaShoppingCart;

//   return (
//     <div className="flex items-center justify-between mb-8">
//       <button
//         onClick={() => navigate('/services')}
//         className="group inline-flex items-center gap-3 px-6 py-4 bg-white text-gray-700 rounded-2xl hover:bg-linear-to-r hover:from-blue-600 hover:to-purple-600 hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl border border-gray-200 hover:border-transparent"
//       >
//         <FaArrowLeft className="text-lg group-hover:transform group-hover:-translate-x-1 transition-transform duration-300" />
//         <span className="font-semibold">Back to Services</span>
//       </button>

//       <div className="flex items-center gap-3 px-5 py-3 bg-linear-to-r from-blue-50 to-purple-50 rounded-2xl border border-blue-200">
//         <IconComponent className="text-blue-600 text-lg" />
//         <span className="text-blue-700 font-semibold">{currentCategory}</span>
//       </div>
//     </div>
//   );
// };

// // ✅ Premium Content Card
// const PremiumContentCard = ({ content, index, openTestimonial, setOpenTestimonial }) => {
//   const [isExpanded, setIsExpanded] = useState(false);

//   const start = content.startDate ? new Date(content.startDate) : null;
//   const end = content.endDate ? new Date(content.endDate) : null;

//   const topServices = parseTopServices(content.topServices);
//   const testimonial = parseTestimonial(content.testimonial);
//   const truncatedDescription = truncateText(content.metaDescription || "");

//   return (
//     <div className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 group relative overflow-hidden">
//       {/* Background Gradient Effect */}
//       <div className="absolute inset-0 bg-linear-to-br from-blue-50/50 to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

//       <div className="relative z-10 flex flex-col lg:flex-row gap-8">
//         {/* Image Section */}
//         {content.imageUrl && (
//           <div className="w-full lg:w-[320px] shrink-0 overflow-hidden rounded-2xl group-hover:rounded-3xl transition-all duration-500">
//             <div className="relative overflow-hidden rounded-2xl">
//               <img
//                 src={content.imageUrl}
//                 alt={content.title}
//                 className="w-full h-48 lg:h-52 object-cover transform group-hover:scale-110 transition-transform duration-700"
//               />
//               <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
//             </div>
//           </div>
//         )}

//         {/* Content Section */}
//         <div className="flex-1 space-y-6">
//           {/* Title */}
//           <h1 className="text-3xl font-bold bg-linear-to-r from-gray-800 to-blue-800 bg-clip-text text-transparent group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-500">
//             {content.title}
//           </h1>

//           {/* Meta Row */}
//           <div className="flex flex-wrap items-center gap-4">
//             {/* Website Link */}
//             {content.websiteLink && (
//               <a 
//                 href={content.websiteLink} 
//                 target="_blank" 
//                 rel="noopener noreferrer"
//                 className="inline-flex items-center gap-3 px-5 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 font-semibold"
//               >
//                 <FaExternalLinkAlt className="text-sm" />
//                 <span>Visit Website</span>
//               </a>
//             )}

//             {/* Duration Badge */}
//             {(start || end) && (
//               <div className="flex items-center gap-3 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 px-5 py-3 rounded-xl text-green-800 font-semibold">
//                 <FaCalendarAlt className="text-green-600 text-lg" />
//                 <span>Duration:</span>
//                 <span className="text-green-700">
//                   {start?.toLocaleDateString("en-US", { year: "numeric", month: "short" })}
//                   {end && " - " + end.toLocaleDateString("en-US", { year: "numeric", month: "short" })}
//                 </span>
//               </div>
//             )}
//           </div>

//           {/* Description with Expand/Collapse */}
//           {content.metaDescription && (
//             <div className="text-gray-600 leading-relaxed text-lg">
//               <div className="relative">
//                 <div 
//                   className={`transition-all duration-500 ${
//                     isExpanded ? 'max-h-none' : 'max-h-24 overflow-hidden'
//                   }`}
//                 >
//                   {isExpanded ? content.metaDescription : truncatedDescription.text}

//                   {truncatedDescription.isTruncated && !isExpanded && (
//                     <button
//                       onClick={() => setIsExpanded(true)}
//                       className="text-blue-600 hover:text-blue-800 font-semibold ml-2 inline-flex items-center gap-1 transition-colors group/readmore"
//                     >
//                       Read More
//                       <FaChevronRight className="text-xs group-hover/readmore:transform group-hover/readmore:translate-x-0.5 transition-transform" />
//                     </button>
//                   )}
//                 </div>

//                 {isExpanded && truncatedDescription.isTruncated && (
//                   <button
//                     onClick={() => setIsExpanded(false)}
//                     className="text-blue-600 hover:text-blue-800 font-semibold mt-3 inline-flex items-center gap-1 transition-colors group/readless"
//                   >
//                     Read Less
//                     <FaChevronRight className="text-xs transform rotate-180 group-hover/readless:transform group-hover/readless:-translate-x-0.5 transition-transform" />
//                   </button>
//                 )}
//               </div>
//             </div>
//           )}

//           {/* Services and Testimonial Section */}
//           <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pt-4">
//             {/* Services */}
//             <div className="flex-1">
//               <div className="flex items-start gap-4 flex-wrap">
//                 <div className="flex items-center gap-2 bg-gradient-to-r from-blue-50 to-purple-50 px-4 py-2 rounded-xl">
//                   <FaTags className="text-blue-600" />
//                   <h3 className="font-bold text-gray-800 whitespace-nowrap">
//                     Top Services:
//                   </h3>
//                 </div>

//                 <div className="flex flex-wrap gap-3">
//                   {topServices.length > 0 ? (
//                     topServices.slice(0, 4).map((service, i) => (
//                       <span
//                         key={i}
//                         className="px-4 py-2 bg-gradient-to-r from-blue-100 to-blue-50 text-blue-700 rounded-xl text-sm font-semibold border border-blue-200 shadow-sm hover:shadow-md transition-shadow duration-300"
//                       >
//                         {service}
//                       </span>
//                     ))
//                   ) : (
//                     <span className="text-gray-500 text-sm bg-gray-100 px-4 py-2 rounded-xl">No services listed</span>
//                   )}
//                   {topServices.length > 4 && (
//                     <span className="px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-50 text-gray-600 rounded-xl text-sm font-semibold border border-gray-200">
//                       +{topServices.length - 4} more
//                     </span>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* Testimonial Button */}
//             {testimonial?.name && (
//               <button
//                 onClick={() => setOpenTestimonial(index)}
//                 className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 cursor-pointer whitespace-nowrap shrink-0"
//               >
//                 <FaRocket className="text-sm" />
//                 View Testimonial
//               </button>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// // ✅ Helper functions
// const truncateText = (text, maxLength = 150) => {
//   if (!text || text.length <= maxLength) return { text, isTruncated: false };
//   return {
//     text: text.substring(0, maxLength) + "...",
//     isTruncated: true
//   };
// };

// const parseTopServices = (topServices) => {
//   if (!topServices) return [];
//   if (Array.isArray(topServices)) return topServices;
//   if (typeof topServices === 'string') {
//     try {
//       const parsed = JSON.parse(topServices);
//       return Array.isArray(parsed) ? parsed : [];
//     } catch {
//       return [];
//     }
//   }
//   return [];
// };

// const parseTestimonial = (testimonial) => {
//   if (!testimonial) return null;
//   if (typeof testimonial === 'object') return testimonial;
//   if (typeof testimonial === 'string') {
//     try {
//       return JSON.parse(testimonial);
//     } catch {
//       return null;
//     }
//   }
//   return null;
// };

// // ✅ Testimonial Modal Component
// const TestimonialModal = ({ testimonial, onClose }) => {
//   if (!testimonial) return null;

//   return (
//     <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-3xl max-w-2xl w-full p-8 relative animate-slideUp">
//         <button
//           onClick={onClose}
//           className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
//         >
//           &times;
//         </button>

//         <div className="text-center mb-6">
//           <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-3xl mx-auto mb-4">
//             {testimonial.name?.charAt(0) || "U"}
//           </div>
//           <h3 className="text-2xl font-bold text-gray-800">{testimonial.name}</h3>
//           {testimonial.position && (
//             <p className="text-gray-600 mt-1">{testimonial.position}</p>
//           )}
//           {testimonial.company && (
//             <p className="text-blue-600 font-medium">{testimonial.company}</p>
//           )}
//         </div>

//         <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl border border-blue-100">
//           <p className="text-gray-700 text-lg leading-relaxed italic">
//             "{testimonial.message || testimonial.content}"
//           </p>
//         </div>

//         <div className="flex justify-center mt-8">
//           <button
//             onClick={onClose}
//             className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl"
//           >
//             Close Testimonial
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// // ✅ Main Component
// export default function PremiumBlogDetailsPageWithLimitedServices() {
//   const { slug } = useParams();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [blog, setBlog] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [openTestimonial, setOpenTestimonial] = useState(null);

//   // ✅ Get category from navigation state OR detect from slug
//   const [activeCategory, setActiveCategory] = useState(() => {
//     // First priority: from navigation state (when coming from Blog5)
//     if (location.state?.category) {
//       return location.state.category;
//     }
//     // Second priority: detect from slug
//     return detectCategoryFromSlug(slug);
//   });

//   // ✅ Category URLs mapping (NO "ALL" category)
//   const categoryUrls = {
//     "E-Commerce & Services": "/services/top-web-development-companies-india",
//     "Real Estate & Property Solutions": "/services/top-real-estate-property-companies-india",
//     "HRMS & Employee Systems": "/services/top-hrms-employee-systems-companies-india",
//     "Education & ERP": "/services/top-education-erp-companies-india",
//     "Healthcare & Wellness": "/services/top-healthcare-companies-india",
//     "Custom Software Development": "/services/top-custom-software-development-companies-india",
//   };

//   useEffect(() => {
//     const fetchBlog = async () => {
//       setLoading(true);
//       try {
//         const response = await api.get(`/blogs/${slug}?includeCompanies=true`);
//         setBlog(response.data?.data || null);
//       } catch (error) {
//         console.error("Error fetching blog:", error);
//         setBlog(null);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchBlog();
//   }, [slug]);

//   const handleCategoryChange = (category) => {
//     setActiveCategory(category);
//     if (categoryUrls[category]) {
//       navigate(categoryUrls[category]);
//     }
//   };

//   // ✅ Auto-detect category from blog data if available
//   useEffect(() => {
//     if (blog?.category || blog?.tags) {
//       const blogCategory = blog.category || 
//         (blog.tags && typeof blog.tags === 'string' ? blog.tags.split(',')[0] : null);

//       const validCategories = [
//         "E-Commerce & Services",
//         "Real Estate & Property Solutions", 
//         "HRMS & Employee Systems",
//         "Education & ERP",
//         "Healthcare & Wellness",
//         "Custom Software Development"
//       ];

//       if (blogCategory && validCategories.includes(blogCategory)) {
//         setActiveCategory(blogCategory);
//       }
//     }
//   }, [blog]);

//   const publishedOn = blog?.created_at;
//   const blogContents = blog?.blogContents || [];
//   const headerTitle = blog?.bannerTitle || "";
//   const headerExcerpt = stripHtml(blogContents?.[0]?.content || "");

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
//         <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
//       </div>
//     );
//   }

//   if (!blog) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center text-2xl font-semibold text-red-600">
//         Blog not found
//       </div>
//     );
//   }

//   const currentTestimonial = openTestimonial !== null 
//     ? parseTestimonial(blogContents[openTestimonial]?.testimonial)
//     : null;

//   return (
//     <>
//       <Helmet>
//         <title>{headerTitle}</title>
//         <meta name="description" content={headerExcerpt} />
//       </Helmet>

//       {/* Enhanced Header */}
//       <DetailBlogHeader
//         title={headerTitle}
//         backgroundImage={blog.bannerImageUrl}
//         bannerDescription={blog.bannerDescription}
//         author={blogContents[0]?.author}
//         date={publishedOn}
//         excerpt={headerExcerpt}
//       />

//       {/* Limited Services with Arrow Navigation (NO "ALL") */}
//       <LimitedServicesWithArrows 
//         activeCategory={activeCategory}
//         onCategoryChange={handleCategoryChange}
//       />

//       <section className="py-12 md:py-16 bg-gradient-to-br from-blue-100 to-purple-50/30">
//         <div className="max-w-7xl mx-auto px-4 md:px-8">
//           {/* Context Aware Back Button */}
//           <ContextAwareBackButton currentCategory={activeCategory} />

//           {/* Premium Content Blocks */}
//           {blogContents.map((content, index) => (
//             <PremiumContentCard
//               key={index}
//               content={content}
//               index={index}
//               openTestimonial={openTestimonial}
//               setOpenTestimonial={setOpenTestimonial}
//             />
//           ))}
//         </div>
//       </section>

//       {/* Testimonial Modal */}
//       {currentTestimonial && (
//         <TestimonialModal
//           testimonial={currentTestimonial}
//           onClose={() => setOpenTestimonial(null)}
//         />
//       )}
//     </>
//   );
// }

import React, { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { FaExternalLinkAlt, FaCalendarAlt, FaArrowLeft, FaTags, FaRocket, FaChevronLeft, FaChevronRight, FaShoppingCart, FaHome, FaUsers, FaGraduationCap, FaHeartbeat, FaCode } from "react-icons/fa";
import api from "../API/api";
import { Helmet } from "react-helmet-async";
import DetailBlogHeader from "../components/Blog/DetailBlogHeader";

// ✅ stripHtml function
const stripHtml = (html = "") => {
  if (!html) return "";
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
};

// ✅ Helper: Detect category from slug
const detectCategoryFromSlug = (slug) => {
  if (!slug) return "E-Commerce & Services";

  const slugLower = slug.toLowerCase();

  if (slugLower.includes('e-commerce') || slugLower.includes('web-development')) {
    return "E-Commerce & Services";
  } else if (slugLower.includes('real-estate') || slugLower.includes('property')) {
    return "Real Estate & Property Solutions";
  } else if (slugLower.includes('hrms') || slugLower.includes('employee')) {
    return "HRMS & Employee Systems";
  } else if (slugLower.includes('education') || slugLower.includes('erp')) {
    return "Education & ERP";
  } else if (slugLower.includes('healthcare') || slugLower.includes('wellness')) {
    return "Healthcare & Wellness";
  } else if (slugLower.includes('custom-software') || slugLower.includes('development')) {
    return "Custom Software Development";
  }

  return "E-Commerce & Services"; // Default
};

// ✅ Limited Services with Arrow Navigation (WITHOUT "ALL")
const LimitedServicesWithArrows = ({ activeCategory, onCategoryChange }) => {
  const categories = [
    { 
      name: "E-Commerce & Services", 
      icon: FaShoppingCart, 
      color: "from-blue-500 to-blue-700",
    },
    { 
      name: "Real Estate & Property Solutions", 
      icon: FaHome, 
      color: "from-green-500 to-green-700",
    },
    { 
      name: "HRMS & Employee Systems", 
      icon: FaUsers, 
      color: "from-purple-500 to-purple-700",
    },
    { 
      name: "Education & ERP", 
      icon: FaGraduationCap, 
      color: "from-orange-500 to-orange-700",
    },
    { 
      name: "Healthcare & Wellness", 
      icon: FaHeartbeat, 
      color: "from-red-500 to-red-700",
    },
    { 
      name: "Custom Software Development", 
      icon: FaCode, 
      color: "from-indigo-500 to-indigo-700",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(2); // Default mobile value

  // Calculate visible categories based on screen size
  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth >= 1280) {
        setVisibleCount(5);
      } else if (window.innerWidth >= 1024) {
        setVisibleCount(4);
      } else if (window.innerWidth >= 768) {
        setVisibleCount(3);
      } else {
        setVisibleCount(2); // Mobile: 2 categories
      }
    };

    updateVisibleCount();
    window.addEventListener('resize', updateVisibleCount);
    return () => window.removeEventListener('resize', updateVisibleCount);
  }, []);

  // Find current category index
  useEffect(() => {
    const index = categories.findIndex(cat => cat.name === activeCategory);
    if (index !== -1) {
      setCurrentIndex(index);
    }
  }, [activeCategory]);

  const handlePrevious = () => {
    const prevIndex = (currentIndex - 1 + categories.length) % categories.length;
    setCurrentIndex(prevIndex);
    onCategoryChange(categories[prevIndex].name);
  };

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % categories.length;
    setCurrentIndex(nextIndex);
    onCategoryChange(categories[nextIndex].name);
  };

  // Get visible categories
  const getVisibleCategories = () => {
    const startIndex = currentIndex;
    const visibleCategories = [];

    for (let i = 0; i < visibleCount; i++) {
      const index = (startIndex + i) % categories.length;
      visibleCategories.push(categories[index]);
    }

    return visibleCategories;
  };

  const visibleCategories = getVisibleCategories();

  return (
    <div className="bg-gradient-to-r from-gray-50 to-blue-50 border-b border-gray-200 sticky top-0 z-30 shadow-lg">
      <div className="max-w-7xl mx-auto px-2 sm:px-4">
        <div className="flex items-center justify-between py-2 sm:py-4">
          {/* Left Arrow */}
          <button
            onClick={handlePrevious}
            className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white text-gray-600 rounded-lg sm:rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all duration-300 border border-gray-200 shadow-md hover:shadow-lg shrink-0"
            title="Previous Category"
          >
            <FaChevronLeft className="text-sm sm:text-base md:text-lg" />
          </button>

          {/* Limited Visible Categories */}
          <div className="flex-1 mx-2 sm:mx-3 md:mx-4">
            <div className="flex items-center justify-center gap-1.5 sm:gap-2 md:gap-3">
              {visibleCategories.map((category, index) => {
                const IconComponent = category.icon;
                const isActive = category.name === activeCategory;

                return (
                  <button
                    key={index}
                    onClick={() => {
                      const categoryIndex = categories.findIndex(cat => cat.name === category.name);
                      setCurrentIndex(categoryIndex);
                      onCategoryChange(category.name);
                    }}
                    className={`flex items-center gap-1.5 sm:gap-2 md:gap-3 px-2 sm:px-3 md:px-4 lg:px-5 py-1.5 sm:py-2 md:py-3 rounded-lg sm:rounded-xl whitespace-nowrap transition-all duration-300 transform hover:scale-105 border flex-1 max-w-[150px] sm:max-w-[180px] md:max-w-[200px] min-w-0 ${
                      isActive
                        ? `bg-gradient-to-r ${category.color} text-white border-transparent shadow-lg sm:shadow-xl scale-105`
                        : `bg-white text-gray-700 border-gray-200 hover:bg-gradient-to-r hover:${category.color} hover:text-white hover:border-transparent hover:shadow-md sm:hover:shadow-lg`
                    }`}
                  >
                    <IconComponent className="text-xs sm:text-sm md:text-base lg:text-lg shrink-0" />
                    <span className="font-medium sm:font-semibold text-xs sm:text-sm truncate">
                      {/* Show abbreviated text on mobile */}
                      {window.innerWidth < 640 ? 
                        category.name.split(' ')[0] + (category.name.includes('&') ? ' &...' : '') :
                        category.name
                      }
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Arrow */}
          <button
            onClick={handleNext}
            className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white text-gray-600 rounded-lg sm:rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all duration-300 border border-gray-200 shadow-md hover:shadow-lg shrink-0"
            title="Next Category"
          >
            <FaChevronRight className="text-sm sm:text-base md:text-lg" />
          </button>
        </div>

        {/* Progress Indicator - Hide on mobile, show on tablet+ */}
        <div className="hidden sm:flex justify-center gap-1.5 pb-2 sm:pb-3">
          {categories.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentIndex(index);
                onCategoryChange(categories[index].name);
              }}
              className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-blue-600 w-4 sm:w-6' 
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

// ✅ Context Aware Back Button
const ContextAwareBackButton = ({ currentCategory }) => {
  const navigate = useNavigate();
  const categoryIcons = {
    "E-Commerce & Services": FaShoppingCart,
    "Real Estate & Property Solutions": FaHome,
    "HRMS & Employee Systems": FaUsers,
    "Education & ERP": FaGraduationCap,
    "Healthcare & Wellness": FaHeartbeat,
    "Custom Software Development": FaCode,
  };

  const IconComponent = categoryIcons[currentCategory] || FaShoppingCart;

  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-0 mb-6 sm:mb-8">
      <button
        onClick={() => navigate('/services')}
        className="group inline-flex items-center justify-center sm:justify-start gap-2 sm:gap-3 px-4 sm:px-6 py-3 sm:py-4 bg-white text-gray-700 rounded-xl sm:rounded-2xl hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:text-white transition-all duration-300 shadow-md sm:shadow-lg hover:shadow-xl border border-gray-200 hover:border-transparent w-full sm:w-auto"
      >
        <FaArrowLeft className="text-sm sm:text-base group-hover:transform group-hover:-translate-x-1 transition-transform duration-300" />
        <span className="font-medium sm:font-semibold text-sm sm:text-base">Back to Services</span>
      </button>

      <div className="flex items-center justify-center sm:justify-start gap-2 sm:gap-3 px-3 sm:px-5 py-2 sm:py-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl sm:rounded-2xl border border-blue-200 w-full sm:w-auto">
        <IconComponent className="text-blue-600 text-sm sm:text-base md:text-lg" />
        <span className="text-blue-700 font-medium sm:font-semibold text-sm sm:text-base truncate">
          {currentCategory}
        </span>
      </div>
    </div>
  );
};

// ✅ Premium Content Card
const PremiumContentCard = ({ content, index, openTestimonial, setOpenTestimonial }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const start = content.startDate ? new Date(content.startDate) : null;
  const end = content.endDate ? new Date(content.endDate) : null;

  const topServices = parseTopServices(content.topServices);
  const testimonial = parseTestimonial(content.testimonial);
  const truncatedDescription = truncateText(content.metaDescription || "");

  return (
    <div className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 md:p-8 hover:shadow-xl sm:hover:shadow-2xl transition-all duration-500 group relative overflow-hidden mb-6 sm:mb-8">
      {/* Background Gradient Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <div className="relative z-10 flex flex-col lg:flex-row gap-4 sm:gap-6 md:gap-8">
        {/* Image Section */}
        {content.imageUrl && (
          <div className="w-full lg:w-[280px] xl:w-[320px] shrink-0 overflow-hidden rounded-xl sm:rounded-2xl group-hover:rounded-2xl sm:group-hover:rounded-3xl transition-all duration-500">
            <div className="relative overflow-hidden rounded-xl sm:rounded-2xl">
              <img
                src={content.imageUrl}
                alt={content.title}
                className="w-full h-40 sm:h-44 md:h-48 lg:h-52 object-cover transform group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </div>
        )}

        {/* Content Section */}
        <div className="flex-1 space-y-3 sm:space-y-4 md:space-y-6">
          {/* Title */}
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-gray-800 to-blue-800 bg-clip-text text-transparent group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-500 leading-tight">
            {content.title}
          </h1>

          {/* Meta Row */}
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2 sm:gap-3 md:gap-4">
            {/* Website Link */}
            {content.websiteLink && (
              <a 
                href={content.websiteLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 sm:gap-3 px-3 sm:px-4 md:px-5 py-2 sm:py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg sm:rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-md sm:shadow-lg hover:shadow-xl hover:scale-105 font-medium sm:font-semibold text-sm sm:text-base w-full sm:w-auto"
              >
                <FaExternalLinkAlt className="text-xs sm:text-sm" />
                <span>Visit Website</span>
              </a>
            )}

            {/* Duration Badge */}
            {(start || end) && (
              <div className="flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 px-3 sm:px-4 md:px-5 py-2 sm:py-3 rounded-lg sm:rounded-xl text-green-800 font-medium sm:font-semibold text-sm sm:text-base w-full sm:w-auto justify-center sm:justify-start">
                <FaCalendarAlt className="text-green-600 text-sm sm:text-base md:text-lg" />
                <span>Duration:</span>
                <span className="text-green-700">
                  {start?.toLocaleDateString("en-US", { year: "numeric", month: "short" })}
                  {end && " - " + end.toLocaleDateString("en-US", { year: "numeric", month: "short" })}
                </span>
              </div>
            )}
          </div>

          {/* Description with Expand/Collapse */}
          {content.metaDescription && (
            <div className="text-gray-600 leading-relaxed text-sm sm:text-base md:text-lg">
              <div className="relative">
                <div 
                  className={`transition-all duration-500 ${
                    isExpanded ? 'max-h-none' : 'max-h-20 sm:max-h-24 overflow-hidden'
                  }`}
                >
                  {isExpanded ? content.metaDescription : truncatedDescription.text}

                  {truncatedDescription.isTruncated && !isExpanded && (
                    <button
                      onClick={() => setIsExpanded(true)}
                      className="text-blue-600 hover:text-blue-800 font-medium sm:font-semibold ml-1 sm:ml-2 inline-flex items-center gap-1 transition-colors group/readmore text-sm sm:text-base"
                    >
                      Read More
                      <FaChevronRight className="text-xs group-hover/readmore:transform group-hover/readmore:translate-x-0.5 transition-transform" />
                    </button>
                  )}
                </div>

                {isExpanded && truncatedDescription.isTruncated && (
                  <button
                    onClick={() => setIsExpanded(false)}
                    className="text-blue-600 hover:text-blue-800 font-medium sm:font-semibold mt-2 sm:mt-3 inline-flex items-center gap-1 transition-colors group/readless text-sm sm:text-base"
                  >
                    Read Less
                    <FaChevronRight className="text-xs transform rotate-180 group-hover/readless:transform group-hover/readless:-translate-x-0.5 transition-transform" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Services and Testimonial Section */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 sm:gap-4 md:gap-6 pt-2 sm:pt-3 md:pt-4">
            {/* Services */}
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-3 md:gap-4 flex-wrap">
                <div className="flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-blue-50 to-purple-50 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl">
                  <FaTags className="text-blue-600 text-sm sm:text-base" />
                  <h3 className="font-bold text-gray-800 whitespace-nowrap text-sm sm:text-base">
                    Top Services:
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5 sm:gap-2 md:gap-3">
                  {topServices.length > 0 ? (
                    topServices.slice(0, 3).map((service, i) => (
                      <span
                        key={i}
                        className="px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 bg-gradient-to-r from-blue-100 to-blue-50 text-blue-700 rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium sm:font-semibold border border-blue-200 shadow-sm hover:shadow-md transition-shadow duration-300"
                      >
                        {service.length > 20 ? service.substring(0, 20) + '...' : service}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-500 text-xs sm:text-sm bg-gray-100 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl">No services listed</span>
                  )}
                  {topServices.length > 3 && (
                    <span className="px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 bg-gradient-to-r from-gray-100 to-gray-50 text-gray-600 rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium sm:font-semibold border border-gray-200">
                      +{topServices.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Testimonial Button */}
            {testimonial?.name && (
              <button
                onClick={() => setOpenTestimonial(index)}
                className="flex items-center justify-center gap-2 sm:gap-3 px-4 sm:px-5 md:px-6 py-2 sm:py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg sm:rounded-xl font-medium sm:font-semibold hover:from-blue-700 hover:to-blue-700 transition-all duration-300 shadow-md sm:shadow-lg hover:shadow-xl hover:scale-105 cursor-pointer whitespace-nowrap shrink-0 w-full sm:w-auto text-sm sm:text-base"
              >
                <FaRocket className="text-xs sm:text-sm" />
                View Testimonial
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ✅ Helper functions
const truncateText = (text, maxLength = 120) => {
  if (!text || text.length <= maxLength) return { text, isTruncated: false };
  return {
    text: text.substring(0, maxLength) + "...",
    isTruncated: true
  };
};

const parseTopServices = (topServices) => {
  if (!topServices) return [];
  if (Array.isArray(topServices)) return topServices;
  if (typeof topServices === 'string') {
    try {
      const parsed = JSON.parse(topServices);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  return [];
};

const parseTestimonial = (testimonial) => {
  if (!testimonial) return null;
  if (typeof testimonial === 'object') return testimonial;
  if (typeof testimonial === 'string') {
    try {
      return JSON.parse(testimonial);
    } catch {
      return null;
    }
  }
  return null;
};

// ✅ Testimonial Modal Component
const TestimonialModal = ({ testimonial, onClose }) => {
  if (!testimonial) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4">
      <div className="bg-white rounded-xl sm:rounded-2xl md:rounded-3xl max-w-2xl w-full p-4 sm:p-6 md:p-8 relative animate-slideUp max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 sm:top-4 sm:right-4 text-gray-400 hover:text-gray-600 text-xl sm:text-2xl"
        >
          &times;
        </button>

        <div className="text-center mb-4 sm:mb-6">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl sm:text-3xl mx-auto mb-3 sm:mb-4">
            {testimonial.name?.charAt(0) || "U"}
          </div>
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800">{testimonial.name}</h3>
          {testimonial.position && (
            <p className="text-gray-600 mt-1 text-sm sm:text-base">{testimonial.position}</p>
          )}
          {testimonial.company && (
            <p className="text-blue-600 font-medium text-sm sm:text-base">{testimonial.company}</p>
          )}
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-blue-100">
          <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed italic">
            "{testimonial.message || testimonial.content}"
          </p>
        </div>

        <div className="flex justify-center mt-6 sm:mt-8">
          <button
            onClick={onClose}
            className="px-4 sm:px-5 md:px-6 py-2 sm:py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg sm:rounded-xl font-medium sm:font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-md sm:shadow-lg hover:shadow-xl text-sm sm:text-base"
          >
            Close Testimonial
          </button>
        </div>
      </div>
    </div>
  );
};

// ✅ Main Component
export default function PremiumBlogDetailsPageWithLimitedServices() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [openTestimonial, setOpenTestimonial] = useState(null);

  // ✅ Get category from navigation state OR detect from slug
  const [activeCategory, setActiveCategory] = useState(() => {
    // First priority: from navigation state (when coming from Blog5)
    if (location.state?.category) {
      return location.state.category;
    }
    // Second priority: detect from slug
    return detectCategoryFromSlug(slug);
  });

  // ✅ Category URLs mapping (NO "ALL" category)
  const categoryUrls = {
    "E-Commerce & Services": "/services/top-web-development-companies-india",
    "Real Estate & Property Solutions": "/services/top-real-estate-property-companies-india",
    "HRMS & Employee Systems": "/services/top-hrms-employee-systems-companies-india",
    "Education & ERP": "/services/top-education-erp-companies-india",
    "Healthcare & Wellness": "/services/top-healthcare-companies-india",
    "Custom Software Development": "/services/top-custom-software-development-companies-india",
  };

  useEffect(() => {
    const fetchBlog = async () => {
      setLoading(true);
      try {
        const response = await api.get(`/blogs/${slug}?includeCompanies=true`);
        setBlog(response.data?.data || null);
      } catch (error) {
        console.error("Error fetching blog:", error);
        setBlog(null);
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [slug]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    if (categoryUrls[category]) {
      navigate(categoryUrls[category]);
    }
  };

  // ✅ Auto-detect category from blog data if available
  useEffect(() => {
    if (blog?.category || blog?.tags) {
      const blogCategory = blog.category || 
        (blog.tags && typeof blog.tags === 'string' ? blog.tags.split(',')[0] : null);

      const validCategories = [
        "E-Commerce & Services",
        "Real Estate & Property Solutions", 
        "HRMS & Employee Systems",
        "Education & ERP",
        "Healthcare & Wellness",
        "Custom Software Development"
      ];

      if (blogCategory && validCategories.includes(blogCategory)) {
        setActiveCategory(blogCategory);
      }
    }
  }, [blog]);

  const publishedOn = blog?.created_at;
  const blogContents = blog?.blogContents || [];
  const headerTitle = blog?.bannerTitle || "";
  const headerExcerpt = stripHtml(blogContents?.[0]?.content || "");

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="animate-spin rounded-full h-12 w-12 sm:h-16 sm:w-16 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center text-lg sm:text-xl md:text-2xl font-semibold text-red-600 px-4 text-center">
        Blog not found
      </div>
    );
  }

  const currentTestimonial = openTestimonial !== null 
    ? parseTestimonial(blogContents[openTestimonial]?.testimonial)
    : null;

  return (
    <>
      <Helmet>
        <title>{headerTitle}</title>
        <meta name="description" content={headerExcerpt} />
      </Helmet>

      {/* Enhanced Header */}
      <DetailBlogHeader
        title={headerTitle}
        backgroundImage={blog.bannerImageUrl}
        bannerDescription={blog.bannerDescription}
        author={blogContents[0]?.author}
        date={publishedOn}
        excerpt={headerExcerpt}
      />

      {/* Limited Services with Arrow Navigation (NO "ALL") */}
      <LimitedServicesWithArrows 
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
      />

      <section className="py-6 sm:py-8 md:py-12 lg:py-16 bg-gradient-to-br from-blue-100 to-purple-50/30">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          {/* Context Aware Back Button */}
          <ContextAwareBackButton currentCategory={activeCategory} />

          {/* Premium Content Blocks */}
          {blogContents.map((content, index) => (
            <PremiumContentCard
              key={index}
              content={content}
              index={index}
              openTestimonial={openTestimonial}
              setOpenTestimonial={setOpenTestimonial}
            />
          ))}
        </div>
      </section>

      {/* Testimonial Modal */}
      {currentTestimonial && (
        <TestimonialModal
          testimonial={currentTestimonial}
          onClose={() => setOpenTestimonial(null)}
        />
      )}
    </>
  );
}