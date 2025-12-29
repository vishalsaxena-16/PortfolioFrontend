import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function ServiceCategories() {
    const navigate = useNavigate();
    
    const tabs = [
        "E-Commerce & Services",
        "Real Estate & Property Solutions",
        "HRMS & Employee Systems",
        "Education & ERP",
        "Healthcare & Wellness",
        "Custom Software Development",
    ];

    const items = [
        "E-Commerce & Services",
        "Real Estate & Property Solutions",
        "HRMS & Employee Systems",
        "Education & ERP",
        "Healthcare & Wellness",
        "Custom Software Development",
    ];

    // Add your image URLs here
    const iconURLs = {
        "E-Commerce & Services": "/Home/home-2.png",
        "Real Estate & Property Solutions": "/Home/home-3.png",
        "HRMS & Employee Systems": "/Home/home-4.png",
        "Education & ERP": "/Home/home-5.png",
        "Healthcare & Wellness": "/Home/home-6.png",
        "Custom Software Development": "/Home/home-7.png",
    };

    // Define routes for each service category
    const serviceRoutes = {
        "E-Commerce & Services": "/services/top-web-development-companies-india",
        "Real Estate & Property Solutions": "/services/top-real-estate-property-companies-india",
        "HRMS & Employee Systems": "/services/top-hrms-employee-systems-companies-india",
        "Education & ERP": "/services/top-education-erp-companies-india",
        "Healthcare & Wellness": "/services/top-healthcare-companies-india",
        "Custom Software Development": "/services/top-custom-software-development-companies-india",
    };

    const scrollRef = useRef(null);
    const [active, setActive] = useState(0);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(true);

    const handleTabClick = (index) => {
        setActive(index);
        scrollToTab(index);
    };

    const handleServiceClick = (serviceName) => {
        const route = serviceRoutes[serviceName];
        if (route) {
            navigate(route);
        } else {
            // Fallback route if specific route not defined
            navigate('/services', { state: { category: serviceName } });
        }
    };

    const scrollToTab = (index) => {
        const container = scrollRef.current;
        const tab = container.children[index];

        container.scrollTo({
            left: tab.offsetLeft - container.clientWidth / 2 + tab.clientWidth / 2,
            behavior: "smooth",
        });
    };

    const handleNext = () => {
        const nextIndex = (active + 1) % tabs.length;
        setActive(nextIndex);
        scrollToTab(nextIndex);
    };

    const handlePrev = () => {
        const prevIndex = (active - 1 + tabs.length) % tabs.length;
        setActive(prevIndex);
        scrollToTab(prevIndex);
    };

    // Update arrow visibility based on scroll position
    const updateArrowVisibility = () => {
        const container = scrollRef.current;
        if (container) {
            setShowLeftArrow(container.scrollLeft > 0);
            setShowRightArrow(
                container.scrollLeft < container.scrollWidth - container.clientWidth - 10
            );
        }
    };

    // Add keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'ArrowLeft') {
                handlePrev();
            } else if (e.key === 'ArrowRight') {
                handleNext();
            } else if (e.key === 'Enter' && active >= 0) {
                // Enter key to navigate to service page
                handleServiceClick(tabs[active]);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [active, tabs.length]);

    // Auto-scroll when active changes
    useEffect(() => {
        const container = scrollRef.current;
        const tab = container?.children[active];

        if (container && tab) {
            container.scrollTo({
                left: tab.offsetLeft - container.clientWidth / 2 + tab.clientWidth / 2,
                behavior: "smooth",
            });
        }
    }, [active]);

    // Update arrow visibility on scroll and resize
    useEffect(() => {
        const container = scrollRef.current;
        if (container) {
            container.addEventListener('scroll', updateArrowVisibility);
            window.addEventListener('resize', updateArrowVisibility);
            updateArrowVisibility(); // Initial check

            return () => {
                container.removeEventListener('scroll', updateArrowVisibility);
                window.removeEventListener('resize', updateArrowVisibility);
            };
        }
    }, []);

    return (
        <div className="bg-[#01091d] text-white py-14 px-4">
            <h2 className="text-center text-4xl tracking-wide font-black mb-10 text-transparent bg-clip-text bg-linear-to-r from-slate-800 via-blue-600 to-blue-300">
                BROWSE OUR SERVICE CATEGORIES
            </h2>

            {/* IMPROVED TOP SCROLLABLE TABS WITH ARROWS */}
            <div className="flex justify-center items-center w-full mb-8 relative">
                {/* Left Arrow */}
                {showLeftArrow && (
                    <button
                        onClick={handlePrev}
                        className="absolute left-4 z-20 bg-[#031036] hover:bg-[#052160] border border-blue-500/30 hover:border-blue-400 rounded-full w-10 h-10 flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg shadow-blue-500/20"
                    >
                        <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                )}

                <div className="relative w-full max-w-4xl">
                    {/* Gradient fade effects */}
                    <div className="absolute left-0 top-0 bottom-0 w-20 bg-linear-to-r from-[#01091d] to-transparent z-10 pointer-events-none" />
                    <div className="absolute right-0 top-0 bottom-0 w-20 bg-linear-to-l from-[#01091d] to-transparent z-10 pointer-events-none" />

                    <div
                        ref={scrollRef}
                        className="flex space-x-8 overflow-x-auto scrollbar-hide px-4 py-2"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {tabs.map((tab, i) => (
                            <button
                                key={i}
                                onClick={() => handleTabClick(i)}
                                className={`relative px-6 py-3 rounded-xl transition-all duration-300 whitespace-nowrap transform hover:scale-105 shrink-0 ${active === i
                                    ? "bg-linear-to-r from-blue-600 to-blue-400 text-white shadow-lg shadow-blue-500/25 scale-105"
                                    : "bg-[#031036] text-gray-300 hover:text-white hover:bg-[#052160] hover:shadow-md hover:shadow-blue-500/10"
                                    }`}
                            >
                                {tab}

                                {/* Active indicator dot */}
                                {active === i && (
                                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right Arrow */}
                {showRightArrow && (
                    <button
                        onClick={handleNext}
                        className="absolute right-4 z-20 bg-[#031036] hover:bg-[#052160] border border-blue-500/30 hover:border-blue-400 rounded-full w-10 h-10 flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg shadow-blue-500/20"
                    >
                        <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                )}
            </div>

            {/* SERVICE TAGS WITH IMG ICONS - NOW CLICKABLE WITH ROUTING */}
            <div className="flex flex-wrap justify-center gap-8 max-w-7xl mx-auto">
                {items.map((item, i) => (
                    <div
                        key={i}
                        onClick={() => handleServiceClick(item)}
                        className={`flex items-center gap-3 px-5 py-4 rounded-2xl border text-sm font-medium transition-all duration-300 cursor-pointer transform hover:scale-105 group ${active === i
                            ? "bg-linear-to-r from-blue-600/20 to-blue-400/20 border-blue-400 shadow-lg shadow-blue-500/30 scale-105"
                            : "bg-[#031036] border-blue-600/40 shadow-[0_0_10px_rgba(0,102,255,0.3)] hover:shadow-[0_0_15px_rgba(0,140,255,0.5)] hover:border-blue-400"
                            }`}
                        onMouseEnter={() => setActive(i)}
                    >
                        {/* IMPROVED ICON STYLING */}
                        <div className={`p-2 rounded-full transition-all duration-300 group-hover:bg-blue-500/20 ${active === i ? "bg-blue-500/20" : "bg-white/10"
                            }`}>
                            <img
                                src={iconURLs[item]}
                                alt={item}
                                className="w-8 h-8 object-contain"
                            />
                        </div>

                        <div className="flex items-center gap-2">
                            <span className={`font-semibold transition-colors duration-300 ${active === i ? "text-blue-300" : "text-gray-200"
                                }`}>
                                {item}
                            </span>
                            {/* Navigation arrow indicator */}
                            <svg 
                                className={`w-4 h-4 transition-all duration-300 ${active === i ? "text-blue-400 translate-x-1" : "text-gray-400 group-hover:translate-x-1"}`}
                                fill="none" 
                                stroke="currentColor" 
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </div>
                    </div>
                ))}
            </div>

            {/* CTA Button for active category */}
            <div className="text-center mt-10">
                <button
                    onClick={() => handleServiceClick(tabs[active])}
                    className="bg-linear-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40"
                >
                    Explore {tabs[active]} Services
                    <svg className="w-5 h-5 ml-2 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>

            {/* Navigation hints */}
            <div className="text-center mt-8 text-gray-400 text-sm">
                <p>Click on categories to explore services • Use ← → arrow keys to navigate • Press Enter to open selected category</p>
            </div>

            {/* Custom CSS to hide scrollbar */}
            <style jsx>{`
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
            `}</style>
        </div>
    );
}