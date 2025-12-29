import React, { useState, useRef } from 'react';
import { MdAttachEmail } from "react-icons/md";
import { PiPhoneCallFill } from "react-icons/pi";
import { IoLocation } from "react-icons/io5";
import { FaPhone } from "react-icons/fa6";
import createContact from "../../Services/ContactApi";

export default function ContactUs() {
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [contact, setContact] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errorMessage, setErrorMessage] = useState("");
  const formRef = useRef(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setContact((prevContact) => ({
      ...prevContact,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    try {
      await createContact(contact);
      setShowSuccessMessage(true);

      // ✅ 3 seconds baad toast message hide ho jayega
      setTimeout(() => {
        setShowSuccessMessage(false);
      }, 3000);

      // ✅ Form reset karo
      setContact({
        name: "",
        phone: "",
        email: "",
        subject: "",
        message: "",
      });

    } catch (error) {
      setErrorMessage(error.message);
    }
  };

  return (
    <div className="bg-linear-to-b from-purple-100 to-white py-12 px-4 sm:px-6 lg:px-8">

      {/* ✅ Success Toast Message */}
      {showSuccessMessage && (
        <div
          className="fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-2xl shadow-xl backdrop-blur-md bg-linear-to-r from-green-500/90 to-emerald-600/90 text-white border border-white/20 animate-fadeInSlide"
        >
          <div className="flex items-center justify-center w-8 h-8 bg-white/20 rounded-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="white"
              className="w-5 h-5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <p className="font-semibold">Message Sent Successfully!</p>
          </div>
        </div>
      )}


      <div className="max-w-6xl mx-auto">
        {/* Contact Form and Info Section */}
        <div className="flex flex-col lg:flex-row gap-8 mb-12">
          {/* Left Column - Contact Information */}
          <div className="w-full lg:w-1/2 space-y-3">
            <div className="mb-8">
              <div className="flex items-start mb-2 font-heading">
                <div>
                  <h2 className="text-3xl md:text-4xl lg:text-4xl font-semibold text-gray-900 font-heading">
                    Get In <span className="text-blue-700">Touch</span>
                  </h2>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-5 pb-6">
                <div className="mt-1">
                  <div className='rounded-md'><MdAttachEmail className='text-4xl bg-blue-700 p-1.5 text-white' /></div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 font-heading">
                    Email Us
                  </h3>
                  <p className="text-gray-600">probey@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start pb-6 gap-5">
                <div className="mt-1">
                  <PiPhoneCallFill className="text-4xl bg-blue-700  p-1.5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 font-heading">
                    Call Us
                  </h3>
                  <p className="text-gray-600">Nepal : 01-5405111, +977-9813091512, +977-9810067402 </p>
                  <p className="text-gray-600">India: 0120-2507151,+91-9711858355,+91-8851075225</p>
                </div>
              </div>

              <div className="flex items-start pb-4 gap-5">
                <div className="mt-1">
                  <IoLocation className="text-4xl bg-blue-700  p-1.5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 font-heading">
                    NEPAL
                  </h3>
                  <p className="text-gray-600">Building No-171, Ward No-3, Pulchowk, Lalitpur (284403), Nepal</p>
                </div>
              </div>

              <div className="flex items-start border-b border-gray-400 pb-4 gap-5">
                <div className="mt-1">
                  <IoLocation className="text-4xl bg-blue-700  p-1.5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 font-heading">
                    INDIA
                  </h3>
                  <p className="text-gray-600">Shop No-5A\C, Jasmine Shopping Complex, Sector-34, Noida (201307), Uttar Pradesh, India</p>
                </div>
              </div>

              <div className="pt-4">
                <h3 className="font-bold text-3xl text-gray-800 mb-4 font-heading">
                  Follow Our Social Media
                </h3>
                <div className="flex gap-4">
                  <a href="#" className="text-gray-600 hover:text-blue-600">
                    <img
                      src="https://res.cloudinary.com/dbjc1bef7/image/upload/v1762493620/linkedin_1_nzgaty.png"
                      className="w-10 mt-1"
                      alt="LinkedIn"
                    />
                  </a>
                  <a href="#" className="text-gray-600 hover:text-blue-600">
                    <img
                      src="https://res.cloudinary.com/dbjc1bef7/image/upload/v1762428873/youtube_1_ds6v5j.png"
                      className="w-12"
                      alt="YouTube"
                    />
                  </a>
                  <a href="#" className="text-gray-600 hover:text-blue-600">
                    <img
                      src="https://res.cloudinary.com/dbjc1bef7/image/upload/v1762429381/facebook_hdltuh.png"
                      className="w-10 mt-1"
                      alt="Facebook"
                    />
                  </a>
                  <a href="#" className="text-gray-600 hover:text-blue-600">
                    <img
                      src="https://res.cloudinary.com/dbjc1bef7/image/upload/v1762429620/instagram_1_ic7l1f.png"
                      className="w-10 mt-1"
                      alt="Instagram"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="w-full lg:w-1/2 px-2 md:px-4 pb-4 pt-1">
            <div className="mb-8">
              <div className="flex items-start mb-2 font-heading">
                <div>
                  <h2 className="text-3xl md:text-4xl lg:text-4xl font-semibold text-gray-900 font-heading">
                    Send Us A <span className="text-blue-700 ">Message</span>
                  </h2>
                </div>
              </div>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit} ref={formRef}>
              <div>
                <label
                  htmlFor="name"
                  className="block text-md font-semibold text-gray-700 mb-1 font-heading"
                >
                  Enter Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={contact.name}
                  onChange={handleInputChange}
                  placeholder="Name"
                  className="w-full ps-1 rounded-b-md border-b border-gray-400 focus:outline-none focus:border-black text-sm py-2 placeholder:text-gray-400"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-md font-semibold text-gray-700 mb-1 font-heading"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={contact.email}
                  onChange={handleInputChange}
                  placeholder="Email"
                  className="w-full ps-1 rounded-b-md border-b border-gray-400 focus:outline-none focus:border-black text-sm py-2 placeholder:text-gray-400"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-md font-semibold text-gray-700 mb-1 font-heading"
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={contact.phone}
                  onChange={handleInputChange}
                  placeholder="Phone Number"
                  className="w-full ps-1 rounded-b-md border-b border-gray-400 focus:outline-none focus:border-black text-sm py-2 placeholder:text-gray-400"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-md font-semibold text-gray-700 mb-1 font-heading"
                >
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={contact.subject}
                  onChange={handleInputChange}
                  placeholder="Subject"
                  className="w-full ps-1 rounded-b-md border-b border-gray-400 focus:outline-none focus:border-black text-sm py-2 placeholder:text-gray-400"
                  required
                />
              </div>

              <div className="relative">
                <div className="flex justify-between items-center mb-1">
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Message
                  </label>
                  <span className="text-xs text-gray-400">(Add 1–200 words)</span>
                </div>
                <textarea
                  id="message"
                  name="message"
                  value={contact.message}
                  onChange={handleInputChange}
                  placeholder="Message..."
                  className="w-full ps-1 rounded-b-md border-b border-gray-400 focus:outline-none focus:border-black text-sm py-2 placeholder:text-gray-400"
                  rows={4}
                  required
                />
              </div>

              {errorMessage && (
                <p className="text-red-600 text-sm">{errorMessage}</p>
              )}

              <div>
                <button
                  type="submit"
                  className="w-full rounded-md bg-blue-700 text-white py-2 px-4 hover:bg-blue-800 transition duration-300 focus:outline-none focus:ring-1 focus:ring-purple-300 focus:ring-offset-1 cursor-pointer"
                >
                  Send Now
                </button>
              </div>

              {/* <p className="text-sm text-center text-gray-600">
                We'll get back to you within 2 business days.
              </p> */}
            </form>
          </div>
        </div>

        {/* ✅ Correct Map - Noida address ke according */}
        {/* <div className="w-full rounded-lg overflow-hidden shadow-lg">
          <iframe
            className="w-full h-96 border-0"
            frameBorder="0"
            src="https://www.google.com/maps/embed/v1/place?q=Shop+No+5A%2FC+Jasmine+Shopping+Complex+Sector+34+Noida+India&key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8"
            allowFullScreen
            title="Pacex Sports Noida Location"
          ></iframe>
        </div> */}
      </div>
    </div>
  )
}