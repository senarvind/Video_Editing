import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaInstagram, FaFacebook, FaYoutube, FaWhatsapp } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Arvind from "../assets/ArvindProfile.jpg";

function LandingPage() {
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  const services = [
    "shoot services",
    "edit services",
    "other services",
    "poster making",
    "social media handle",
    "thumbnail design",
  ];

  const clients = [
    {
      name: "Arvind",
      review: "A worthy piece of praise",
      img: "https://randomuser.me/api/portraits/men/45.jpg",
    },
    {
      name: "Hema",
      review: "Fantastic work and feedback",
      img: "https://randomuser.me/api/portraits/women/65.jpg",
    },
    {
      name: "Aman",
      review: "A genuinely glowing review",
      img: "https://randomuser.me/api/portraits/men/23.jpg",
    },
  ];

  const sampleWorks = [
    {
      title: "Cinematic Video Edit",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVKUyPrbCqbYy0XGZlCk7JhZFX2Ad9J4Vrrw&s",
      link: "https://www.youtube.com/watch?v=2Vv-BfVoq4g",
      desc: "Professional cinematic color grading and motion editing.",
    },
    {
      title: "Wedding Shoot Edit",
      img: "https://www.premiumbeat.com/blog/wp-content/uploads/2019/12/thumbnail-cover.jpg?w=875&h=490&crop=1",
      link: "https://www.youtube.com/watch?v=RsaEYgXJXEA",
      desc: "Stylish wedding shoot video editing with soft tones.",
    },
    {
      title: "Travel Vlog Edit",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8ARyy19eXzDoq2qvmWZBiCJRa5zMdta_LBA&s",
      link: "https://www.youtube.com/watch?v=ScMzIvxBSi4",
      desc: "Vibrant edits and transitions for travel content.",
    },
  ];

  return (
    <div
      className="min-h-screen text-white font-sans relative bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0?auto=format&fit=crop&w=1920&q=80')",
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10">
        {/* Header */}
        <header className="flex justify-between items-center px-6 py-4 border-b border-white/30">
          <h1 className="text-xl font-semibold">Landing Page</h1>
          <div className="flex items-center gap-4">
            <a href="https://www.instagram.com/creative_shiva_01?igsh=MTA4Y3k3amZoaW83bw==" target="_blank" rel="noopener noreferrer">
              <FaInstagram className="text-2xl hover:text-pink-500 transition" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FaWhatsapp className="text-2xl hover:text-blue-500 transition" />
            </a>
            <a href="http://www.youtube.com/@CreativeShiva01" target="_blank" rel="noopener noreferrer">
              <FaYoutube className="text-2xl hover:text-red-500 transition" />
            </a>
            <button className="border border-white px-4 py-1 rounded hover:bg-white hover:text-black transition" onClick={()=> navigate("/signin")}>
              Sign In
            </button>
          </div>
        </header>

        {/* Hero Section */}
        <section className="flex flex-col items-center text-center justify-center py-24 px-6">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Creative Photography & Editing
          </h2>
          <p className="text-lg text-gray-200 max-w-2xl">
            Capture the moments that matter. From shoots to edits, posters to
            thumbnails — we handle it all with creativity and precision.
          </p>
          <div className="flex gap-4 mt-8">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="bg-white text-black px-6 py-3 rounded-lg font-medium hover:bg-gray-200 transition"
            >
              Our Services
            </button>
            <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition">
              Accessories
            </button>
          </div>

          {/* Dropdown */}
          <AnimatePresence>
            {showDropdown && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="mt-10 bg-white/10 backdrop-blur-md rounded-lg p-6 w-full sm:w-1/2 text-left"
              >
                {services.map((service, idx) => (
                  <div key={idx} className="border-b border-white/20 pb-4 mb-4">
                    <p className="font-semibold capitalize mb-3 text-white">
                      {service}
                    </p>
                   {idx === 0 && (
  <button
    onClick={() => navigate("/shoot-samples")}
    className="border border-white px-4 py-1 rounded hover:bg-white hover:text-black transition"
  >
    View Samples
  </button>
)}
{idx === 1 && (
  <button
    onClick={() => navigate("/edit-samples")}
    className="border border-white px-4 py-1 rounded hover:bg-white hover:text-black transition"
  >
    View Samples
  </button>
)}
{idx === 2 && (
  <button
    onClick={() => navigate("/other-samples")}
    className="border border-white px-4 py-1 rounded hover:bg-white hover:text-black transition"
  >
    View Samples
  </button>
)}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Clients Section */}
        <section className="py-16 px-6 bg-gray-50 text-black">
          <h2 className="text-2xl font-semibold mb-6 text-center">
            Our Happy Clients
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {clients.map((client, index) => (
              <div
                key={index}
                className="border rounded-lg p-5 shadow-sm flex flex-col items-center text-center bg-white hover:shadow-md transition"
              >
                <img
                  src={client.img}
                  alt={client.name}
                  className="w-20 h-20 rounded-full object-cover mb-3 border-2 border-gray-300"
                />
                <p className="text-gray-700 italic mb-2">
                  "{client.review}"
                </p>
                <p className="font-semibold">- {client.name}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="py-6 text-center text-gray-400 bg-black/80">
          © {new Date().getFullYear()} Creative Studio. All Rights Reserved.
        </footer>
      </div>
    </div>
  );
}

export default LandingPage;
