import React from "react";

const SidebarForm = () => {
    return (
        <div className="w-[280px] bg-[#222] text-white p-4 py-30  rounded-md border border-gray-700">
            {/* Header */}
            <div className="bg-green-900 text-white font-semibold text-center py-2 rounded-md mb-4">
                Send Request....
            </div>
            {/* Name */}
            <label className="text-sm block mb-1">Your Name (required)</label>
            <input
                type="text"
                className="w-full bg-[#3a3a3a] text-white text-sm p-2 mb-3 rounded focus:outline-none focus:ring-2 focus:ring-green-600"
            />
            {/* Email */}
            <label className="text-sm block mb-1">Your Email (required)</label>
            <input
                type="email"
                className="w-full bg-[#3a3a3a] text-white text-sm p-2 mb-3 rounded focus:outline-none focus:ring-2 focus:ring-green-600"
            />

            {/* Subject */}
            <label className="text-sm block mb-1">Subject</label>
            <input
                type="text"
                className="w-full bg-[#3a3a3a] text-white text-sm p-2 mb-3 rounded focus:outline-none focus:ring-2 focus:ring-green-600"
            />

            {/* Phone */}
            <label className="text-sm block mb-1">Phone (required)</label>
            <div className="flex items-center mb-3">
                <div className="bg-[#3a3a3a] text-white px-2 py-2 rounded-l text-sm border-r border-gray-600">
                    🇮🇳 +91
                </div>
                <input
                    type="text"
                    className="flex-1 bg-[#3a3a3a] text-white text-sm p-2 rounded-r focus:outline-none focus:ring-2 focus:ring-green-600"
                />
            </div>

            {/* Message */}
            <label className="text-sm block mb-1">Your Message</label>
            <textarea
                rows="4"
                className="w-full bg-[#3a3a3a] text-white text-sm p-2 mb-3 rounded focus:outline-none focus:ring-2 focus:ring-green-600 resize-none"
            ></textarea>

            {/* Checkbox */}
            <div className="flex items-start mb-4">
                <input
                    type="checkbox"
                    className="mt-1 mr-2 accent-green-600 cursor-pointer"
                />
                <p className="text-xs text-gray-300 leading-tight">
                    By submitting confirm my acceptance of the{" "}
                    <span className="text-green-500 underline cursor-pointer">
                        T&C
                    </span>{" "}
                    and{" "}
                    <span className="text-green-500 underline cursor-pointer">
                        privacy policy
                    </span>
                    . I'm willing to receive updates via Call / SMS
                </p>
            </div>

            {/* Send Button */}
            <button className="cursor-pointer w-full bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 rounded">
                Send
            </button>
        </div>
    );
};

export default SidebarForm;
