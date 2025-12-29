BlogDetailsPage.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router";
import { FaRegClock } from "react-icons/fa";
import DetailBlogHeader from "../Components/Blog/DetailBlogHeader";
import SearchBlog from "../Components/Blog/SearchBlog";
import BlogContent from "../components/Blog/BlogContent";
import Footer from "../components/layout/Footer"
import api from "../API/api";
import { Helmet } from "react-helmet-async";


const stripHtml = (html = "") =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const getExcerpt = (blog) => {
  if (!blog) return "";

  if (blog.metaDescription) {
    return blog.metaDescription;
  }

  const textContent = stripHtml(blog.content);
  return textContent.length > 170
    ? `${textContent.slice(0, 170)}...`
    : textContent;
};

const calculateReadingTime = (html = "") => {
  const words = stripHtml(html).split(" ").filter(Boolean).length;
  if (!words) return "1";
  return Math.max(1, Math.round(words / 200)).toString();
};

export default function BlogDetailsPage() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      setLoading(true);

      try {
        const response = await api.get(`/blogs/${slug}`);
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

  const publishedOn = blog?.created_at || blog?.createdAt || blog?.createdAtUtc;

  const headerExcerpt = useMemo(() => getExcerpt(blog), [blog]);
  const readingTime = useMemo(
    () => calculateReadingTime(blog?.content),
    [blog?.content]
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-heading text-white bg-slate-950">
        Loading blog...
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-slate-950 font-heading text-4xl text-blue-200 flex items-center justify-center">
        <span className="border border-blue-500 px-6 py-3 rounded-full">
          Blog not found
        </span>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{blog.title}</title>
        <meta
          name="description"
          content={headerExcerpt || "Read this blog on Faradic Drone"}
        />
      </Helmet>
      <DetailBlogHeader
        title={blog.title}
        backgroundImage={blog.imageUrl}
        author={blog.author}
        date={publishedOn}
        excerpt={headerExcerpt}
      />

      <section className="py-12 md:py-20 relative">
        <div className="mx-auto w-full max-w-7xl px-4 md:px-8 lg:px-12 xl:px-0">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 xl:gap-6">
            {/* Main Content */}
            <article className="w-full lg:w-2/3 xl:w-3/4 rounded-3xl border border-slate-300/50 bg-white px-4 sm:px-6 md:px-8 lg:px-12 py-8 md:py-14 text-slate-100 shadow-xl shadow-slate-950/40">
              <header className="mb-8 flex flex-wrap items-center gap-4 sm:gap-6 text-sm font-secondary text-black/90">
                {publishedOn && (
                  <span>{new Date(publishedOn).toLocaleDateString()}</span>
                )}
                <span className="flex items-center gap-2 text-black">
                  <FaRegClock className="text-blue-900" />
                  {readingTime} min read
                </span>
              </header>

              <div className="prose prose-invert max-w-none font-secondary leading-relaxed">
                <BlogContent html={blog.content} />
              </div>

              {blog.author && (
                <footer className="mt-10 rounded-2xl border border-slate-800 bg-white p-4 sm:p-6 font-secondary text-sm text-slate-900">
                  Written by{" "}
                  <span className="font-semibold text-black/90">
                    {blog.author}
                  </span>
                </footer>
              )}
            </article>

            {/* Sidebar - Sticky Search */}
            <div className="max-w-[380px] hidden lg:block">
              <SearchBlog />
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}


// Blog DetailsPage.jsx

// import React, { useEffect, useMemo, useState } from "react";
// import { Link, useParams } from "react-router-dom";
// import { FaRegClock, FaUser, FaMapMarkerAlt } from "react-icons/fa";
// import SearchBlog from "../components/Blog/SearchBlog";
// import api from "../API/api";
// import { Helmet } from "react-helmet-async";
// import DetailBlogHeader from "../Components/Blog/DetailBlogHeader";


// // Helper Functions
// const stripHtml = (html = "") =>
//   html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

// const getExcerpt = (blog) => {
//   if (!blog) return "";
//   if (blog.metaDescription) return blog.metaDescription;
//   const textContent = stripHtml(blog.content);
//   return textContent.length > 170
//     ? `${textContent.slice(0, 170)}...`
//     : textContent;
// };

// const calculateReadingTime = (html = "") => {
//   const words = stripHtml(html).split(" ").filter(Boolean).length;
//   if (!words) return "1";
//   return Math.max(1, Math.round(words / 200)).toString();
// };

// const splitContentIntoSections = (html) => {
//   if (!html) return [];

//   const regex = /<h[23][^>]*>(.*?)<\/h[23]>/gi;
//   const sections = [];
//   let lastIndex = 0;
//   let match;

//   while ((match = regex.exec(html)) !== null) {
//     const heading = match[1];
//     const start = match.index;
//     const end = regex.lastIndex;

//     if (sections.length > 0) {
//       const prev = sections[sections.length - 1];
//       prev.content = html.slice(prev.end, start).trim();
//     }

//     sections.push({ heading, start, end, content: "" });
//     lastIndex = end;
//   }

//   if (sections.length > 0 && lastIndex < html.length) {
//     sections[sections.length - 1].content = html.slice(lastIndex).trim();
//   } else if (sections.length === 0) {
//     sections.push({ heading: "Full Article", content: html });
//   }

//   return sections;
// };

// export default function BlogDetailsPage() {
//   const { slug } = useParams();
//   const [blog, setBlog] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchBlog = async () => {
//       setLoading(true);
//       try {
//         const response = await api.get(`/blogs/${slug}`);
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

//   const publishedOn = blog?.created_at || blog?.createdAt || blog?.createdAtUtc;
//   const headerExcerpt = useMemo(() => getExcerpt(blog), [blog]);
//   const readingTime = useMemo(
//     () => calculateReadingTime(blog?.content),
//     [blog?.content]
//   );

//   const sections = useMemo(
//     () => splitContentIntoSections(blog?.content),
//     [blog?.content]
//   );

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-2xl font-semibold text-blue-600 bg-gray-50">
//         Loading blog...
//       </div>
//     );
//   }

//   if (!blog) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center text-2xl font-semibold text-red-600">
//         Blog not found
//       </div>
//     );
//   }

//   return (
//     <>
//       <Helmet>
//         <title>{blog.title}</title>
//         <meta
//           name="description"
//           content={headerExcerpt || "Read this blog on Faradic Drone"}
//         />
//       </Helmet>
//       <DetailBlogHeader
//         title={blog.title}
//         backgroundImage={blog.imageUrl}
//         author={blog.author}
//         date={publishedOn}
//         excerpt={headerExcerpt}
//       />
//       {/* ==== Blog Section ==== */}
//       <section className="py-12 md:py-14 bg-gray-50">
//         <div className="max-w-9xl mx-auto px-4 md:px-8 flex flex-col lg:flex-row gap-8">
//           {/* ====== LEFT CONTENT ====== */}
//           <div className="flex-1 space-y-6">
//             {/* === Combined Card: Image Left, Title + Overview Right, Meta Bottom === */}
//             <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6 md:p-8 hover:shadow-lg transition flex flex-col lg:flex-row gap-6">
//               {/* Image Section */}
//               {blog.imageUrl && (
//                 <div className="w-full lg:w-[300px] flex-shrink-0">
//                   <img
//                     src={blog.imageUrl}
//                     alt={blog.title}
//                     className="w-full h-[200px] object-cover rounded-lg"
//                   />
//                 </div>
//               )}

//               {/* Text Section */}
//               <div className="flex-1 flex flex-col justify-between">
//                 <div className="space-y-4">
//                   <h1 className="text-3xl font-bold text-gray-900">{blog.title}</h1>
//                   <p className="text-gray-600 leading-relaxed">{headerExcerpt}</p>
//                 </div>

//                 {/* Author & Meta Info */}
//                 <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-gray-500">
//                   {blog.author && (
//                     <span className="flex items-center gap-2">
//                       <FaUser className="text-blue-500" /> {blog.author}
//                     </span>
//                   )}
//                   <span className="flex items-center gap-2">
//                     <FaRegClock className="text-blue-600" /> {readingTime} min read
//                   </span>

//                   {publishedOn && (
//                     <span>
//                       {new Date(publishedOn).toLocaleDateString("en-US", {
//                         year: "numeric",
//                         month: "short",
//                         day: "numeric",
//                       })}
//                     </span>
//                   )}
//                   {blog.location && (
//                     <span className="flex items-center gap-2">
//                       <FaMapMarkerAlt className="text-blue-500" /> {blog.location}
//                     </span>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* ==== Sections Below ==== */}
//             {sections.map((section, index) => (
//               <div
//                 key={index}
//                 className="bg-white border border-gray-200 rounded-xl shadow-md p-6 md:p-8 hover:shadow-lg transition"
//               >
//                 <h3 className="text-xl font-semibold text-gray-800 mb-3">
//                   {section.heading}
//                 </h3>
//                 <div
//                   className="prose max-w-none text-gray-700 leading-relaxed"
//                   dangerouslySetInnerHTML={{ __html: section.content }}
//                 />
//               </div>
//             ))}
//           </div>

//           {/* ====== RIGHT SIDEBAR ====== */}
//           <div className="w-full lg:w-[350px] flex-shrink-0">
//             <div className="sticky top-28">
//               {/* <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 mb-6">
//                 <Link to="/">
//                   <button className="w-full cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg mb-3 transition">
//                     VISIT WEBSITE
//                   </button>
//                 </Link>
//                 <button className="w-full cursor-pointer border border-blue-600 text-blue-600 font-semibold py-3 rounded-lg hover:bg-blue-50 transition">
//                   VIEW PORTFOLIO
//                 </button>
//               </div> */}
//               <SearchBlog />
//             </div>
//           </div>
//         </div>
//       </section>

//     </>
//   );
// }

// BlogSidebar.jsx----------------->
// import { Link, useNavigate } from "react-router-dom";

// const BlogSidebar = ({ title, image, id, slug }) => {
//   const navigate = useNavigate();

//   const targetPath = slug ? `/blog/${slug}` : id ? `/blog/${id}` : "/blog";

//   const handleClick = () => {
//     navigate(targetPath);
//   };

//   return (
//     <article
//       className="group flex cursor-pointer items-center gap-4 rounded-2xl border shadow border-slate-800/10  bg-white p-4 transition hover:bg-blue-100/100"
//       onClick={handleClick}
//     >
//       <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl bg-white/10">
//         {image ? (
//           <img
//             src={image}
//             alt={title}
//             className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
//           />
//         ) : (
//           <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
//             No Image
//           </div>
//         )}
//       </div>
//       <div className="flex-1">
//         <h3 className="text-sm font-semibold text-black leading-snug">
//           {title}
//         </h3>
//         <Link
//           to={targetPath}
//           onClick={(event) => event.stopPropagation()}
//           className="mt-2 inline-flex items-center text-xs font-secondary text-blue-400 hover:text-blue-300"
//         >
//           Read Article
//         </Link>
//       </div>
//     </article>
//   );
// };

// export default BlogSidebar;


// --------------------------------------------------->>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// BlogDetailPage New Working code.

// import React, { useEffect, useMemo, useState } from "react";
// import { useParams } from "react-router-dom";
// import { FaRegClock, FaUser, FaMapMarkerAlt, FaBuilding } from "react-icons/fa";
// import SearchBlog from "../components/Blog/SearchBlog";
// import api from "../API/api";
// import { Helmet } from "react-helmet-async";
// import DetailBlogHeader from "../Components/Blog/DetailBlogHeader";

// const stripHtml = (html = "") =>
//   html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

// const getExcerpt = (blog) => {
//   if (!blog) return "";
//   if (blog.metaDescription) return blog.metaDescription;
//   const textContent = stripHtml(blog.content);
//   return textContent.length > 170
//     ? `${textContent.slice(0, 170)}...`
//     : textContent;
// };

// const calculateReadingTime = (html = "") => {
//   const words = stripHtml(html).split(" ").filter(Boolean).length;
//   if (!words) return "1";
//   return Math.max(1, Math.round(words / 200)).toString();
// };

// const splitContentIntoSections = (html) => {
//   if (!html) return [];

//   const regex = /<h[23][^>]*>(.*?)<\/h[23]>/gi;
//   const sections = [];
//   let lastIndex = 0;
//   let match;

//   while ((match = regex.exec(html)) !== null) {
//     const heading = match[1];
//     const start = match.index;
//     const end = regex.lastIndex;

//     if (sections.length > 0) {
//       const prev = sections[sections.length - 1];
//       prev.content = html.slice(prev.end, start).trim();
//     }

//     sections.push({ heading, start, end, content: "" });
//     lastIndex = end;
//   }

//   if (sections.length > 0 && lastIndex < html.length) {
//     sections[sections.length - 1].content = html.slice(lastIndex).trim();
//   } else if (sections.length === 0 && html) {
//     sections.push({ heading: "Full Article", content: html });
//   }

//   return sections;
// };

// export default function BlogDetailsPage() {
//   const { slug } = useParams();
//   const [blog, setBlog] = useState(null);
//   const [loading, setLoading] = useState(true);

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

//   const publishedOn = blog?.created_at || blog?.createdAt || blog?.createdAtUtc;
//   const headerExcerpt = useMemo(() => getExcerpt(blog), [blog]);
//   const readingTime = useMemo(
//     () => calculateReadingTime(blog?.content),
//     [blog?.content]
//   );

//   const sections = useMemo(
//     () => splitContentIntoSections(blog?.content),
//     [blog?.content]
//   );

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
//       </div>
//     );
//   }

//   if (!blog) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center text-2xl font-semibold text-red-600">
//         Blog not found
//       </div>
//     );
//   }

//   // Paragraphs
//   const paragraphs = [blog.para1, blog.para2, blog.para3, blog.para4]
//     .filter((para) => para && para.trim() !== "");

//   // ✅ Company Sections (from backend)
//   const companySections = blog.companySections || [];

//   return (
//     <>
//       <Helmet>
//         <title>{blog.title}</title>
//         <meta
//           name="description"
//           content={headerExcerpt || "Read this blog on Faradic Drone"}
//         />
//       </Helmet>

//       <DetailBlogHeader
//         title={blog.title}
//         backgroundImage={blog.imageUrl}
//         author={blog.author}
//         date={publishedOn}
//         excerpt={headerExcerpt}
//       />

//       <section className="py-12 md:py-14 bg-gray-50">
//         <div className="max-w-9xl mx-auto px-4 md:px-8 flex flex-col lg:flex-row gap-8">
//           {/* LEFT CONTENT */}
//           <div className="flex-1 space-y-6">
//             {/* Featured Card */}
//             <div className="bg-white border border-gray-200 rounded-md   p-6 md:p-8 flex flex-col lg:flex-row gap-6   transition">
//               {blog.imageUrl && (
//                 <div className="w-full lg:w-[300px] flex-shrink-0">
//                   <img
//                     src={blog.imageUrl}
//                     alt={blog.title}
//                     className="w-full h-[200px] object-cover rounded-md"
//                   />
//                 </div>
//               )}
//               <div className="flex-1 flex flex-col justify-between">
//                 <div className="space-y-4">
//                   <h1 className="text-3xl font-bold text-gray-900">{blog.title}</h1>
//                   <p className="text-gray-600 leading-relaxed">{headerExcerpt}</p>
//                 </div>
//                 <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-gray-500">
//                   {blog.author && (
//                     <span className="flex items-center gap-2">
//                       <FaUser className="text-blue-500" /> {blog.author}
//                     </span>
//                   )}
//                   <span className="flex items-center gap-2">
//                     <FaRegClock className="text-blue-600" /> {readingTime} min read
//                   </span>
//                   {publishedOn && (
//                     <span>
//                       {new Date(publishedOn).toLocaleDateString("en-US", {
//                         year: "numeric",
//                         month: "short",
//                         day: "numeric",
//                       })}
//                     </span>
//                   )}
//                   {blog.location && (
//                     <span className="flex items-center gap-2">
//                       <FaMapMarkerAlt className="text-blue-500" /> {blog.location}
//                     </span>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* Dynamic Blog Sections */}
//             {sections.map((section, index) => (
//               <div
//                 key={`section-${index}`}
//                 className="bg-white border border-gray-200 rounded-md   p-6 md:p-8   transition"
//               >
//                 <h3 className="text-xl font-semibold text-gray-800 mb-3">
//                   {section.heading}
//                 </h3>
//                 <div
//                   className="prose max-w-none text-gray-700 leading-relaxed"
//                   dangerouslySetInnerHTML={{ __html: section.content }}
//                 />
//               </div>
//             ))}

//             {/* ✅ Company Sections (New Dynamic Section) */}
//             {companySections.length > 0 && (
//               <div className="space-y-6 mt-10">

//                 {companySections.map((section, idx) => (
//                   <div
//                     key={`company-${idx}`}
//                     className="bg-white border border-gray-200 rounded-md   p-6 md:p-8   transition"
//                   >
//                     <h3 className="text-xl font-semibold text-gray-800 mb-3">
//                       {section.title}
//                     </h3>
//                     <div
//                       className="prose max-w-none text-gray-700 leading-relaxed"
//                       dangerouslySetInnerHTML={{ __html: section.description }}
//                     />
//                   </div>
//                 ))}
//               </div>
//             )}
//             {/* Paragraphs */}
//             {paragraphs.length > 0 &&
//               paragraphs.map((para, idx) => (
//                 <div
//                   key={`para-${idx}`}
//                   className="bg-white border border-gray-200 rounded-md   p-6 md:p-8   transition"
//                 >
//                   <div
//                     className="prose max-w-none text-gray-700 leading-relaxed"
//                     dangerouslySetInnerHTML={{ __html: para }}
//                   />
//                 </div>
//               ))}
//           </div>

//           {/* RIGHT SIDEBAR */}
//           <div className="w-full lg:w-[350px] flex-shrink-0">
//             <div className="sticky top-28">
//               <SearchBlog />
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }