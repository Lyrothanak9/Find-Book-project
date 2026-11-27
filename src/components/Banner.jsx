import React from "react";
import { motion as Motion } from "framer-motion";

import Image from "../assets/book_image.png";
import FloatingParticle from "./FloatingParticle";

const Banner = () => {
  return (
    <section className="bg-gradient-to-br from-gray-900 to-blue-900/30 relative overflow-hidden py-10 sm:py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-6 w-full items-center">
          {/* Text Content */}
          <div className="md:col-span-5 flex flex-col justify-center space-y-5">
            <Motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent leading-tight"
            >
              Interactive Library
            </Motion.h1>

            <Motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-base sm:text-lg text-cyan-100/80 max-w-md"
            >
              Explore our collection with dynamic previews and immersive
              experiences.
            </Motion.p>

            <Motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" })
              }
              className="bg-gradient-to-r from-cyan-500 to-blue-600 w-fit px-8 py-3 rounded-full font-bold text-white shadow-lg hover:shadow-cyan-500/30 transition-all cursor-pointer"
            >
              Start Exploring
            </Motion.button>
          </div>
          {/* Image Section */}
          <div className="md:col-span-7 h-64 sm:h-80 md:h-[400px] lg:h-[460px] relative flex items-center justify-center">
            <Motion.div
              className="relative w-full h-full flex items-center justify-center"
              animate={{
                y: [0, -16, 0],
                rotateY: [0, 5, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <img
                src={Image}
                alt="Floating open book illustration"
                className="w-full h-full object-contain scale-110"
              />
            </Motion.div>
          </div>
        </div>
      </div>
      <FloatingParticle />
    </section>
  );
};

export default Banner;
