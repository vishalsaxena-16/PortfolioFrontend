import React from "react";
import parse, { domToReact } from "html-react-parser";

function BlogContent({ html }) {
  const options = {
    replace: (domNode) => {
      if (!domNode || !domNode.name) return;

      switch (domNode.name) {
        case "ul":
          return (
            <ul className="list-disc pl-6 mb-4 space-y-2 text-black"> {/* Changed text-gray-200 to text-black */}
              {domToReact(domNode.children, options)}
            </ul>
          );

        case "ol":
          return (
            <ol className="list-decimal pl-6 mb-4 space-y-2 text-black"> {/* Changed text-gray-200 to text-black */}
              {domToReact(domNode.children, options)}
            </ol>
          );

        case "li":
          return (
            <li className="mb-1 leading-relaxed">
              {domToReact(domNode.children, options)}
            </li>
          );

        case "h1":
          return (
            <h1 className="text-3xl font-bold mt-6 mb-4 text-black font-opensans"> {/* Changed text-gray-300 to text-black */}
              {domToReact(domNode.children, options)}
            </h1>
          );

        case "h2":
          return (
            <h2 className="text-2xl font-semibold mt-6 mb-3 text-black font-opensans"> {/* Changed text-gray-300 to text-black */}
              {domToReact(domNode.children, options)}
            </h2>
          );

        case "h3":
          return (
            <h3 className="text-xl font-semibold mt-4 mb-2 text-black font-opensans"> {/* Changed text-gray-200 to text-black */}
              {domToReact(domNode.children, options)}
            </h3>
          );

        case "p":
          return (
            <p className="mb-3 text-black leading-relaxed "> {/* Changed text-gray-200 to text-black */}
              {domToReact(domNode.children, options)}
            </p>
          );

        case "strong":
          return (
            <strong className="font-semibold text-black font-opensans"> {/* Changed text-gray-300 to text-black */}
              {domToReact(domNode.children, options)}
            </strong>
          );

        case "a":
          return (
            <a
              href={domNode.attribs?.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline hover:text-blue-800"
            >
              {domToReact(domNode.children, options)}
            </a>
          );

        case "blockquote":
          return (
            <blockquote className="border-l-4 border-gray-500 pl-4 italic text-black my-4"> {/* Changed text-gray-800 to text-black */}
              {domToReact(domNode.children, options)}
            </blockquote>
          );

        case "img":
          return (
            <img
              src={domNode.attribs?.src}
              alt={domNode.attribs?.alt || "image"}
              className="my-4 rounded-lg shadow"
            />
          );

        default:
          return;
      }
    },
  };

  return (
    <div className="text-base leading-relaxed text-black"> {/* Added text-black to the wrapper div for any un-replaced elements */}
      {parse(html || "", options)}
    </div>
  );
}

export default BlogContent;