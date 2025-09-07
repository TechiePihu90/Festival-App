import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const religions = [
  { name: 'Hinduism', image: '/hindu.jpg', path: '/hindu-festivals' },
  { name: 'Buddhism', image: '/buddh.jpg', path: '/budhism-festivals' },
  { name: 'Islam', image: '/islam.jpg', path: '/islam-festivals' },
  { name: 'Sikhism', image: '/sikh.jpg', path: '/sikh-festivals' },
  { name: 'Christianity', image: '/christan.jpg', path: '/christian-festivals' }
];

const HomePage = () => {
  const navigate = useNavigate();

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        }
      }
    ]
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center p-6"
      style={{ backgroundImage: "url('/background.png')" }} // Replace with your background image
    >
      
      {/* Enhanced Header with 3D and Dynamic Effect */}
      <motion.h1
        className="text-5xl font-extrabold text-center text-purple-800 mb-10 animate-bounce"
        initial={{ opacity: 0, y: -100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
        whileHover={{
          scale: 1.1,
          textShadow: "0px 0px 10px rgba(255,255,255,0.8), 0px 0px 20px rgba(255,255,255,0.6)",
          rotateY: 15,
          rotateX: 5,
        }}
        style={{
          textShadow: "0px 0px 5px rgba(255,255,255,0.8), 0px 0px 15px rgba(255,255,255,0.5)",
        }}
      >
        ✨ Select Your Religion ✨
      </motion.h1>

      {/* Slider for selecting religions */}
      <div className="max-w-6xl mx-auto">
        <Slider {...settings}>
          {religions.map((religion, idx) => (
            <motion.div
              key={idx}
              whileHover={{
                scale: 1.05,
                rotateY: 10,
                rotateX: 5,
                boxShadow: "0px 20px 30px rgba(0,0,0,0.2)"
              }}
              transition={{ type: 'spring', stiffness: 200 }}
              className="px-4"
              onClick={() => navigate(religion.path)}
            >
              <div className="rounded-3xl overflow-hidden shadow-xl bg-white cursor-pointer transform transition-transform duration-300 hover:rotate-1 hover:scale-105">
                <img
                  src={religion.image}
                  alt={religion.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-4 text-center bg-white">
                  <h2 className="text-2xl font-bold text-purple-700">{religion.name}</h2>
                </div>
              </div>
            </motion.div>
          ))}
        </Slider>
      </div>

      {/* Running Text Line */}
      <div className="w-full mt-5 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap text-lg font-semibold text-center text-pink-800">
          <b>Explore various festivals, enjoy spiritual content, and immerse yourself in the celebration of cultures from around the world! 🌍✨</b>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
