// import React, { useEffect, useMemo, useState } from "react";
// import { FaSearch } from "react-icons/fa";
// import api from "../../API/api";
// import BlogSidebar from "./BlogSidebar";

// export default function SearchBlog() {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [blogData, setBlogData] = useState([]);

//   useEffect(() => {
//     const getBlogs = async () => {
//       try {
//         const response = await api.get("/blogs");
//         setBlogData(response.data?.data || []);
//       } catch (error) {
//         console.error("Error fetching blogs:", error);
//       }
//     };

//     getBlogs();
//   }, []);

//   const filteredBlogs = useMemo(() => {
//     const term = searchTerm.trim().toLowerCase();
//     if (!term) return blogData;

//     return blogData.filter((blog) => blog.title?.toLowerCase().includes(term));
//   }, [blogData, searchTerm]);

//   return (
//     <div className="w-full sticky top-20 rounded-md bg-white p-6 shadow shadow-slate-950/40 ">
//       <div className="relative mb-6">
//         <input
//           type="text"
//           value={searchTerm}
//           onChange={(event) => setSearchTerm(event.target.value)}
//           placeholder="Search blogs by title"
//           className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 pl-12 text-sm text-black placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
//         />

//         <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
//           <FaSearch />
//         </span>
//       </div>

//       <h2 className="text-lg font-semibold text-black font-heading mb-4">
//         Newly Added Posts
//       </h2>

//       <div className="space-y-4">
//         {filteredBlogs.length === 0 && (
//           <p className="text-sm text-slate-400 font-secondary">
//             No posts match your search yet.
//           </p>
//         )}

//         {filteredBlogs.slice(0, 5).map((blog, index) => (
//           <BlogSidebar
//             key={blog.id || blog.slug || index}
//             title={blog.title}
//             image={blog.imageUrl}
//             slug={blog.slug}
//             id={blog.id}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }


import React, { useEffect, useMemo, useState } from "react";
import { FaSearch, FaTimes, FaFilter } from "react-icons/fa";
import api from "../../API/api";
import BlogSidebar from "./BlogSidebar";

export default function SearchBlog() {
  const [searchTerm, setSearchTerm] = useState("");
  const [blogData, setBlogData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    const getBlogs = async () => {
      try {
        setLoading(true);
        const response = await api.get("/blogs?includeContents=true");
        setBlogData(response.data?.data || []);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    };

    getBlogs();
  }, []);

  // Extract unique categories from blog contents
  const categories = useMemo(() => {
    const allCategories = new Set();
    blogData.forEach(blog => {
      if (blog.blogContents && blog.blogContents.length > 0) {
        blog.blogContents.forEach(content => {
          if (content.topServices) {
            try {
              const services = typeof content.topServices === 'string' 
                ? JSON.parse(content.topServices) 
                : content.topServices;
              if (Array.isArray(services)) {
                services.forEach(service => allCategories.add(service));
              }
            } catch (error) {
              console.error("Error parsing topServices:", error);
            }
          }
        });
      }
    });
    return ['all', ...Array.from(allCategories)].slice(0, 10);
  }, [blogData]);

  const filteredAndSortedBlogs = useMemo(() => {
    let filtered = blogData;

    // Search filter
    const term = searchTerm.trim().toLowerCase();
    if (term) {
      filtered = filtered.filter((blog) => {
        const title = blog.title || blog.bannerTitle || "";
        const description = blog.bannerDescription || blog.metaDescription || "";
        const contentTitles = blog.blogContents?.map(content => content.title).filter(Boolean) || [];
        const contentDescriptions = blog.blogContents?.map(content => content.metaDescription).filter(Boolean) || [];

        return (
          title.toLowerCase().includes(term) ||
          description.toLowerCase().includes(term) ||
          contentTitles.some(contentTitle => contentTitle.toLowerCase().includes(term)) ||
          contentDescriptions.some(contentDesc => contentDesc.toLowerCase().includes(term))
        );
      });
    }

    // Category filter
    if (selectedCategory !== "all") {
      filtered = filtered.filter(blog => 
        blog.blogContents?.some(content => {
          try {
            const services = typeof content.topServices === 'string' 
              ? JSON.parse(content.topServices) 
              : content.topServices;
            return Array.isArray(services) && services.includes(selectedCategory);
          } catch {
            return false;
          }
        })
      );
    }

    // Sort
    filtered = [...filtered].sort((a, b) => {
      const dateA = new Date(a.created_at || a.createdAt || a.date || 0);
      const dateB = new Date(b.created_at || b.createdAt || b.date || 0);
      const titleA = a.title || a.bannerTitle || "";
      const titleB = b.title || b.bannerTitle || "";

      switch (sortBy) {
        case "newest":
          return dateB - dateA;
        case "oldest":
          return dateA - dateB;
        case "title":
          return titleA.localeCompare(titleB);
        default:
          return 0;
      }
    });

    return filtered;
  }, [blogData, searchTerm, selectedCategory, sortBy]);

  // Get safe blog data for display
  const getBlogDisplayData = (blog) => {
    return {
      id: blog.id,
      slug: blog.slug,
      title: blog.title || blog.bannerTitle || "Untitled Blog",
      image: blog.bannerImageUrl || blog.imageUrl || blog.blogContents?.[0]?.imageUrl,
      author: blog.author || blog.blogContents?.[0]?.author,
      date: blog.created_at || blog.createdAt || blog.date,
      excerpt: blog.bannerDescription || blog.metaDescription || blog.blogContents?.[0]?.metaDescription || "No description available",
      readingTime: blog.readingTime
    };
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("all");
    setSortBy("newest");
  };

  const hasActiveFilters = searchTerm || selectedCategory !== "all" || sortBy !== "newest";

  if (loading) {
    return (
      <div className="w-full sticky top-20 rounded-md bg-white p-6 shadow shadow-slate-950/40">
        <div className="animate-pulse">
          <div className="h-12 bg-gray-200 rounded mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
          <div className="space-y-3">
            {[1, 2, 3].map(n => (
              <div key={n} className="flex gap-3">
                <div className="h-12 w-10 bg-gray-200 rounded"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full sticky top-20 rounded-md bg-white p-6 shadow shadow-slate-950/40">
      {/* Search Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-black font-heading">
          Our Service
        </h2>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`p-2 rounded-md transition-colors ${
            showFilters ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
          title="Toggle filters"
        >
          <FaFilter className="w-4 h-4" />
        </button>
      </div>

      {/* Search Input */}
      <div className="relative mb-4">
        <input
          type="text"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search blogs by title, description..."
          className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 pl-12 pr-10 text-sm text-black placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />

        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
          <FaSearch />
        </span>

        {searchTerm && (
          <button
            onClick={() => setSearchTerm("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            <FaTimes className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Filters Section */}
      {showFilters && (
        <div className="mb-4 space-y-3 p-3 bg-gray-50 rounded-md border">
          {/* Category Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="title">Title A-Z</option>
            </select>
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="w-full py-2 text-sm text-blue-600 hover:text-blue-800 font-medium border border-blue-200 rounded-md hover:bg-blue-50 transition-colors"
            >
              Clear All Filters
            </button>
          )}
        </div>
      )}

      {/* Results Count */}
      <div className="flex items-center justify-between mb-4 text-sm text-gray-600">
        <span>
          {filteredAndSortedBlogs.length} {filteredAndSortedBlogs.length === 1 ? 'post' : 'posts'} found
        </span>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-blue-600 hover:text-blue-800 text-xs"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Blog List */}
      <div className="space-y-4">
        {filteredAndSortedBlogs.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-sm text-slate-500 font-secondary mb-2">
              No posts found matching your criteria.
            </p>
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                Clear filters to see all posts
              </button>
            )}
          </div>
        ) : (
          filteredAndSortedBlogs.slice(0, 6).map((blog, index) => {
            const displayData = getBlogDisplayData(blog);
            
            return (
              <BlogSidebar
                key={blog.id || blog.slug || index}
                title={displayData.title}
                image={displayData.image}
                slug={displayData.slug}
                id={displayData.id}
                author={displayData.author}
                date={displayData.date}
                excerpt={displayData.excerpt}
                readingTime={displayData.readingTime}
                variant="compact"
                showDate={true}
                showExcerpt={true}
                titleLines={2}
                excerptLines={2}
              />
            );
          })
        )}
      </div>

      {/* Show More Button if many results */}
      {filteredAndSortedBlogs.length > 6 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <button className="w-full py-2 text-sm text-blue-600 hover:text-blue-800 font-medium">
            Show More ({filteredAndSortedBlogs.length - 6} more)
          </button>
        </div>
      )}
    </div>
  );
}