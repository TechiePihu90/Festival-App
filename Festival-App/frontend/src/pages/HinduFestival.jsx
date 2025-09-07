import React, { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "../components/ui/Input.jsx";
import { Video, Music, AudioLines, Mic } from "lucide-react";
import { useNavigate } from "react-router-dom"; 
const cardData = [
  { title: "Videos", icon: <Video className="w-6 h-6" />, img: "/festival-videos.jpg" },
  { title: "Songs", icon: <Music className="w-6 h-6" />, img: "/festival-songs.jpg" },
  { title: "Bhajans", icon: <AudioLines className="w-6 h-6" />, img: "/festival-bhajans.jpg" },
  { title: "Kathas", icon: <Mic className="w-6 h-6" />, img: "/festival-katha.jpg" },
];

const HinduFestivals = () => {
  const [searchTerm, setSearchTerm] = useState("");

  // Filter the cards based on the search term (case-insensitive)
  const filteredCards = cardData.filter((card) =>
    card.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleClearSearch = () => {
    setSearchTerm(""); // Clear the search term
  };

   const navigate = useNavigate();

  return (
    <div
      className="min-h-screen bg-cover bg-center p-6 text-white"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/hindu1.background.avif')",
      }}
    >
      {/* Search Bar */}
      <div className="flex justify-center mb-10">
        <div className="backdrop-blur-lg bg-white/20 border border-white/30 shadow-lg rounded-full px-6 py-3 w-full max-w-2xl transition-all duration-300 hover:shadow-xl">
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search festivals, songs, bhajans, kathas..."
            className="bg-transparent outline-none w-full text-white placeholder:text-white/70"
          />
          {searchTerm && (
            <button
              onClick={handleClearSearch}
              className="absolute right-2 top-2 text-white"
            >
              ✖️
            </button>
          )}
        </div>
      </div>

      {/* Ongoing Festivals Section */}
      <div className="mb-10">
        <h2 className="text-3xl font-bold mb-4 text-yellow-300">Ongoing Festivals ✨</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCards.length > 0 ? (
            filteredCards.map((card, index) => (
              <motion.div
                key={index}
                whileHover={{
                  scale: 1.05,
                  rotate: 5,
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="rounded-2xl overflow-hidden shadow-lg bg-white text-black"
              >
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-full h-40 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-bold text-purple-800 flex items-center gap-2">
                    {card.icon} {card.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Explore {card.title} for this festival.
                  </p>
                </div>
              </motion.div>
            ))
          ) : (
            <p className="text-center text-gray-400">No results found for "{searchTerm}"</p>
          )}
        </div>
      </div>

      {/* Upcoming Festivals Section */}
      <div className="mb-10">
        <h2 className="text-3xl font-bold mb-4 text-green-300">Upcoming Festivals 🔮</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCards.length > 0 ? (
            filteredCards.map((card, index) => (
              <motion.div
                key={index}
                whileHover={{
                  scale: 1.05,
                  rotate: -5,
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="rounded-2xl overflow-hidden shadow-lg bg-white text-black"
              >
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-full h-40 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-bold text-indigo-800 flex items-center gap-2">
                    {card.icon} {card.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Prepare for upcoming {card.title}!
                  </p>
                </div>
              </motion.div>
            ))
          ) : (
            <p className="text-center text-gray-400">No results found for "{searchTerm}"</p>
          )}
        </div>
      </div>

      {/* Create Your Own Festival Content */}
      <div>
        <h2 className="text-3xl font-bold mb-4 text-pink-300 text-center">
          Create Your Own Festival Content 🎥
        </h2>
        <motion.div
          className="relative group bg-gradient-to-br from-purple-500 to-pink-500 p-1 rounded-3xl max-w-5xl mx-auto shadow-2xl"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          whileHover={{
            scale: 1.05,
          }}
          transition={{ type: "spring", stiffness: 120, damping: 10 }}
        >
          <div className="bg-white rounded-[22px] overflow-hidden">
            <img
              src="/content.jpeg"
              alt="Create Your Own"
              className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="p-6 text-center">
              <h3 className="text-2xl font-extrabold text-purple-700">
                ✨ Become a Festival Creator!
              </h3>
              <p className="text-gray-600 mt-2">
                Add your unique content—videos, music, bhajans, and kathas—to
                share your festive vibes with the world.
              </p>
              <button  
               onClick={() => navigate("/upload-status")}   // Navigation
               className="mt-4 bg-gradient-to-r from-pink-400 to-purple-600 text-white px-6 py-2 rounded-xl font-bold shadow-lg hover:scale-105 transition-transform">
                Upload Your Festival Story
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HinduFestivals;
