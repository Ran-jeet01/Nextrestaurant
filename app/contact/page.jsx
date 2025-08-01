"use client";
import { useState } from "react";
import Image from "next/image";
import { Calendar } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import Juice from "@/public/assets/juice.jpg";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    service: "",
    eventDate: "",
    guestCount: "",
    inquiry: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Add your form submission logic here
  };

  return (
    <>
      {/* Hero Section */}
      <div className="relative min-h-[40vh] sm:min-h-[50vh] flex items-center justify-center px-4 mb-8 sm:mb-10">
        <Image
          src={Juice}
          alt="Contact Zenko Catering"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="text-center text-white z-10 px-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-medium tracking-widest my-4 sm:my-5">
            CONTACT US
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-8 sm:gap-10 px-4 sm:px-6 mb-8 sm:mb-10 max-w-7xl mx-auto">
        {/* LEFT - Location Info */}
        <div className="w-full lg:w-1/2 flex flex-col text-center lg:text-left">
          <h1 className="text-2xl sm:text-3xl md:text-4xl text-gray-700">
            WHERE WE ARE
          </h1>
          <div className="mt-4 space-y-2 font-light text-gray-600">
            <p>Zenko Nepal</p>
            <p>123 Durbar Marg</p>
            <p>Kathmandu, Nepal 44600</p>
            <p>+977-1-5551234</p>
            <p>concierge.np@Zenko.com</p>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center lg:justify-start gap-4 sm:gap-6 mt-4 text-gray-600 text-lg sm:text-xl">
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-blue-600 transition-colors"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-pink-500 transition-colors"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-blue-800 transition-colors"
            >
              <FaLinkedinIn />
            </a>
          </div>

          {/* Office Hours */}
          <div className="pt-6">
            <h1 className="text-xl sm:text-2xl text-gray-700">OFFICE HOURS</h1>
            <div className="font-light text-gray-600 space-y-1 mt-2">
              <p>Monday - Friday</p>
              <p>7:00 am - 5:00 pm</p>
            </div>
          </div>
        </div>

        {/* RIGHT - Contact Form */}
        <div className="w-full lg:w-1/2">
          <h1 className="text-xl sm:text-2xl font-light tracking-wider text-gray-800 mb-6 sm:mb-8">
            SEND US A MESSAGE
          </h1>
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            {/* Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs sm:text-sm font-light text-gray-600 mb-1 sm:mb-2 tracking-wide"
                >
                  NAME*
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full border-0 border-b border-gray-300 bg-transparent pb-1 sm:pb-2 text-gray-800 placeholder-gray-400 focus:border-gray-600 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs sm:text-sm font-light text-gray-600 mb-1 sm:mb-2 tracking-wide"
                >
                  EMAIL*
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full border-0 border-b border-gray-300 bg-transparent pb-1 sm:pb-2 text-gray-800 placeholder-gray-400 focus:border-gray-600 focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Phone & Address */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label
                  htmlFor="phone"
                  className="block text-xs sm:text-sm font-light text-gray-600 mb-1 sm:mb-2 tracking-wide"
                >
                  PHONE*
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full border-0 border-b border-gray-300 bg-transparent pb-1 sm:pb-2 text-gray-800 placeholder-gray-400 focus:border-gray-600 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label
                  htmlFor="address"
                  className="block text-xs sm:text-sm font-light text-gray-600 mb-1 sm:mb-2 tracking-wide"
                >
                  ADDRESS
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full border-0 border-b border-gray-300 bg-transparent pb-1 sm:pb-2 text-gray-800 placeholder-gray-400 focus:border-gray-600 focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Service */}
            <div>
              <label
                htmlFor="service"
                className="block text-xs sm:text-sm font-light text-gray-600 mb-1 sm:mb-2 tracking-wide"
              >
                WHAT ARE YOU LOOKING FOR?*
              </label>
              <div className="relative">
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  required
                  className="w-full border-0 border-b border-gray-300 bg-transparent pb-1 sm:pb-2 text-gray-800 focus:border-gray-600 focus:outline-none transition-colors appearance-none cursor-pointer pr-6"
                >
                  <option value="">Choose an option</option>
                  <option value="wedding">Wedding Planning</option>
                  <option value="corporate">Corporate Event</option>
                  <option value="birthday">Birthday Party</option>
                  <option value="anniversary">Anniversary</option>
                  <option value="other">Other</option>
                </select>
                <div className="absolute right-0 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg
                    className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Event Date & Guest Count */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label
                  htmlFor="eventDate"
                  className="block text-xs sm:text-sm font-light text-gray-600 mb-1 sm:mb-2 tracking-wide"
                >
                  EVENT DATE
                </label>
                <div className="relative">
                  <input
                    type="date"
                    id="eventDate"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleInputChange}
                    className="w-full border-0 border-b border-gray-300 bg-transparent pb-1 sm:pb-2 text-gray-800 focus:border-gray-600 focus:outline-none transition-colors pr-6"
                  />
                  <Calendar className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>
              <div>
                <label
                  htmlFor="guestCount"
                  className="block text-xs sm:text-sm font-light text-gray-600 mb-1 sm:mb-2 tracking-wide"
                >
                  GUEST COUNT
                </label>
                <input
                  type="number"
                  id="guestCount"
                  name="guestCount"
                  value={formData.guestCount}
                  onChange={handleInputChange}
                  min="1"
                  className="w-full border-0 border-b border-gray-300 bg-transparent pb-1 sm:pb-2 text-gray-800 placeholder-gray-400 focus:border-gray-600 focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Inquiry */}
            <div>
              <label
                htmlFor="inquiry"
                className="block text-xs sm:text-sm font-light text-gray-600 mb-1 sm:mb-2 tracking-wide"
              >
                INQUIRY*
              </label>
              <textarea
                id="inquiry"
                name="inquiry"
                value={formData.inquiry}
                onChange={handleInputChange}
                required
                rows="3"
                className="w-full border-0 border-b border-gray-300 bg-transparent pb-1 sm:pb-2 text-gray-800 placeholder-gray-400 focus:border-gray-600 focus:outline-none transition-colors resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4 sm:pt-6">
              <button
                type="submit"
                className="bg-gray-800 text-white px-6 sm:px-8 py-2 sm:py-3 text-xs sm:text-sm font-light tracking-wider hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-1 sm:focus:ring-offset-2"
              >
                SEND MESSAGE
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
