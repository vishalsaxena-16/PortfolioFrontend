// import { Link, useNavigate } from "react-router-dom";

// const BlogSidebar = ({ title = "Untitled Blog", image, id, slug }) => {
//   const navigate = useNavigate();

//   const targetPath = slug ? `/blog/${slug}` : id ? `/blog/${id}` : "/blog";

//   const handleClick = () => {
//     navigate(targetPath);
//   };

//   // Limit title to 50 characters for consistent look
//   const displayTitle =
//     title.length > 50 ? title.slice(0, 50).trim() + "..." : title;

//   return (
//     <article
//       onClick={handleClick}
//       className="group flex cursor-pointer items-center gap-4 rounded-sm border border-slate-200 bg-white p-1.5 px-2   transition-all hover:-translate-y-1   hover:bg-blue-50"
//     >
//       <div className="relative h-13 w-10 flex-shrink-0 overflow-hidden  bg-slate-100 ring-1 ring-slate-200">
//         {image ? (
//           <img
//             src={image}
//             alt={title}
//             className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
//           />
//         ) : (
//           <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
//             No Image
//           </div>
//         )}
//       </div>

//       <div className="flex-1">
//         <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-slate-800 group-hover:text-blue-600 transition-colors duration-300">
//           {displayTitle}
//         </h3>
//         <Link
//           to={targetPath}
//           onClick={(e) => e.stopPropagation()}
//           className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-blue-500 transition hover:text-blue-400"
//         >
//           <span>Read Article</span>
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             fill="none"
//             viewBox="0 0 24 24"
//             strokeWidth="1.5"
//             stroke="currentColor"
//             className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
//           >
//             <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
//           </svg>
//         </Link>
//       </div>
//     </article>
//   );
// };

// export default BlogSidebar;


import { Link, useNavigate } from "react-router-dom";

const BlogSidebar = ({ 
  title = "Untitled Blog", 
  image, 
  id, 
  slug,
  author,
  date,
  excerpt,
  readingTime,
  metaDescription,
  showAuthor = false,
  showDate = false,
  showExcerpt = false,
  showReadingTime = false,
  titleLines = 2, // Number of lines for title
  excerptLines = 3, // Number of lines for excerpt
  imageSize = "h-13 w-10",
  variant = "default", // 'default', 'compact', 'featured'
  className = "",
  ...props 
}) => {
  const navigate = useNavigate();

  const targetPath = slug ? `/blog/${slug}` : id ? `/blog/${id}` : "/blog";

  const handleClick = () => {
    navigate(targetPath);
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
      });
    } catch (error) {
      return '';
    }
  };

  // Get title character limit based on variant and lines
  const getTitleLimit = () => {
    switch (variant) {
      case 'compact':
        return titleLines === 1 ? 60 : 120;
      case 'featured':
        return titleLines === 1 ? 80 : 160;
      default:
        return titleLines === 1 ? 70 : 140;
    }
  };

  // Smart title truncation
  const getDisplayTitle = () => {
    const limit = getTitleLimit();
    if (title.length <= limit) return title;
    
    // Try to break at the last space before limit
    const truncated = title.slice(0, limit);
    const lastSpace = truncated.lastIndexOf(' ');
    
    if (lastSpace > limit * 0.7) { // Only break if we have a reasonable space
      return truncated.slice(0, lastSpace).trim() + "...";
    }
    
    return truncated.trim() + "...";
  };

  const displayTitle = getDisplayTitle();

  // Get excerpt with line limit
  const getDisplayExcerpt = () => {
    const excerptText = excerpt || metaDescription || '';
    if (!excerptText) return '';
    
    const charLimit = excerptLines * 120; // Approximate characters per line
    if (excerptText.length <= charLimit) return excerptText;
    
    const truncated = excerptText.slice(0, charLimit);
    const lastSpace = truncated.lastIndexOf(' ');
    
    if (lastSpace > charLimit * 0.7) {
      return truncated.slice(0, lastSpace).trim() + "...";
    }
    
    return truncated.trim() + "...";
  };

  // Get container classes based on variant
  const getContainerClasses = () => {
    const baseClasses = "group flex cursor-pointer items-center gap-4 rounded-sm border border-slate-200 bg-white p-1.5 px-2 transition-all hover:-translate-y-1 hover:bg-blue-50 hover:shadow-md";
    
    switch (variant) {
      case 'compact':
        return `${baseClasses} p-1 gap-3`;
      case 'featured':
        return `${baseClasses} p-3 border-2 border-blue-100 hover:border-blue-200`;
      default:
        return baseClasses;
    }
  };

  // Get image classes based on variant
  const getImageClasses = () => {
    const baseClasses = "relative flex-shrink-0 overflow-hidden bg-slate-100 ring-1 ring-slate-200 rounded";
    
    switch (variant) {
      case 'compact':
        return `${baseClasses} h-10 w-8`;
      case 'featured':
        return `${baseClasses} h-16 w-12`;
      default:
        return `${baseClasses} ${imageSize}`;
    }
  };

  // Dynamic line clamp classes
  const getTitleLineClamp = () => {
    return `line-clamp-${Math.min(Math.max(titleLines, 1), 3)}`; // Limit to 1-3 lines
  };

  const getExcerptLineClamp = () => {
    return `line-clamp-${Math.min(Math.max(excerptLines, 1), 4)}`; // Limit to 1-4 lines
  };

  return (
    <article
      onClick={handleClick}
      className={`${getContainerClasses()} ${className}`}
      {...props}
    >
      {/* Image */}
      <div className={getImageClasses()}>
        {image ? (
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
            No Image
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 space-y-1">
        {/* Title with dynamic line clamping */}
        <h3 className={`font-semibold leading-snug text-slate-800 group-hover:text-blue-600 transition-colors duration-300 ${getTitleLineClamp()} ${
          variant === 'compact' ? 'text-xs' : 
          variant === 'featured' ? 'text-sm' : 
          'text-sm'
        }`}>
          {displayTitle}
        </h3>

        {/* Meta Information */}
        {(showAuthor || showDate || showReadingTime) && (
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            {showAuthor && author && (
              <span className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                {author.length > 20 ? author.slice(0, 20) + '...' : author}
              </span>
            )}
            {showDate && date && (
              <span className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {formatDate(date)}
              </span>
            )}
            {showReadingTime && readingTime && (
              <span className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {readingTime} min
              </span>
            )}
          </div>
        )}

        {/* Excerpt with dynamic line clamping */}
        {showExcerpt && (excerpt || metaDescription) && (
          <p className={`text-xs text-slate-600 leading-relaxed ${getExcerptLineClamp()}`}>
            {getDisplayExcerpt()}
          </p>
        )}

        {/* Read More Link */}
        <Link
          to={targetPath}
          onClick={(e) => e.stopPropagation()}
          className={`inline-flex items-center gap-1 font-medium text-blue-500 transition hover:text-blue-400 ${
            variant === 'compact' ? 'text-xs' : 'text-xs'
          }`}
        >
          <span>Read Article</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </Link>
      </div>
    </article>
  );
};

// Default props for common variants
BlogSidebar.defaultProps = {
  showAuthor: false,
  showDate: false,
  showExcerpt: false,
  showReadingTime: false,
  titleLines: 2,
  excerptLines: 3,
  imageSize: "h-13 w-10",
  variant: "default"
};

export default BlogSidebar;