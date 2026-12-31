import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp, FaTimes } from "react-icons/fa"; // Ensure you have react-icons installed

// 1. DATA: Add your 12 Image paths here
const trendingData = [
    // Replace with your actual path
  { id: 1,title: "Kashmir",image: "/images/trending/kashmir package.jpeg"},   // Replace with your actual path},
  { id: 2, title: "Kerala Bliss", image: "/images/trending/kerala.jpeg" },
  { id: 3, title: "Vietnam", image: "/images/trending/Vietnam_ A Vibrant Journey Awaits.png" },
  { id: 4, title: "Ha long Bay", image: "/images/trending/Vietnam Ha long Bay.png" },
  { id: 5, title: "Da Nang & Hoi An", image: "/images/trending/Vietnam Da nand Hanoi.png" },
  { id: 6, title: "Ba Na Hills", image: "/images/trending/Vietnam Ba na Hills.png" },
  { id: 7, title: "Phu Quoc", image: "/images/trending/Vietnam pha qouc.png" },
  { id: 8, title: "Armenia", image: "/images/trending/armenia.png" },
  { id: 9, title: "Azerbaijan", image: "/images/trending/Azerbaijan.png" },
  { id: 10, title: "Georgia", image: "/images/trending/Georgia.png" },
  { id: 11, title: "France", image: "/images/trending/France.png" },
];

const TrendingPackages = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const phoneNumber = "919871047857";
  const waMessage = encodeURIComponent("Hello, I am interested in your Trending Packages.");

  return (
    <div className="bg-gray-50 min-h-screen py-16 relative">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Trending Holiday Packages
          </h1>
          <p className="text-gray-600 text-lg">
            Explore our most popular destinations for this season.
          </p>
        </div>

        {/* Grid System for 12 Images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {trendingData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              viewport={{ once: true }}
              className="group relative cursor-pointer overflow-hidden rounded-xl shadow-lg bg-white"
              onClick={() => setSelectedImage(item)}
            >
              {/* Image */}
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-semibold text-lg border border-white px-4 py-2 rounded-full">
                  View Details
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* --- Image Lightbox Modal (To view flyer clearly) --- */}
      <AnimatePresence>
        {selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-5 right-5 text-white bg-gray-800 p-3 rounded-full hover:bg-gray-700 z-50"
            >
              <FaTimes size={24} />
            </button>

            {/* Enlarged Image */}
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={selectedImage.image}
              alt={selectedImage.title}
              className="max-w-full max-h-[90vh] rounded-lg shadow-2xl"
            />

            {/* Call to Action in Modal */}
            <a
              href={`https://wa.me/${phoneNumber}?text=I am interested in ${selectedImage.title}`}
              target="_blank"
              rel="noreferrer"
              className="absolute bottom-10 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-bold shadow-lg flex items-center gap-2"
            >
              <FaWhatsapp size={20} /> Book This Package
            </a>
          </div>
        )}
      </AnimatePresence>

      {/* --- Floating WhatsApp Enquiry Icon (Fixed Bottom Right) --- */}
            <a
        href={`https://wa.me/${phoneNumber}?text=${waMessage}`}
        target="_blank"
        rel="noreferrer"
        // Changed 'bottom-6' to 'bottom-28' to sit above the chatbot
        className="fixed bottom-28 right-6 z-40 bg-green-500 text-white p-3 rounded-full shadow-xl hover:bg-green-600 hover:scale-110 transition-all duration-300 flex items-center justify-center gap-2 group"
        style={{ width: "50px", height: "50px" }} // Ensures it's a perfect circle like the chatbot
      >
        <FaWhatsapp size={30} />

        {/* Tooltip text that appears on hover (optional) */}
        <span className="absolute right-14 bg-white text-gray-800 text-xs font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md whitespace-nowrap">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
};

export default TrendingPackages;