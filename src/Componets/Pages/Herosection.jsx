// import React from "react";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";

// const textVariant = {
//   hidden: { opacity: 0, y: 40 },
//   visible: (i) => ({
//     opacity: 1,
//     y: 0,
//     transition: {
//       delay: i * 0.15,
//       duration: 0.8,
//       ease: "easeOut",
//     },
//   }),
// };

// const HeroSection = () => {
//   return (
//     <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-900 sm:mt-16 pt-20 sm:pt-0">
//       {/* Animated Background Glow */}
//       <motion.div
//         animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
//         transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
//         className="absolute -top-32 -left-32 w-64 sm:w-96 h-64 sm:h-96 bg-amber-500/20 blur-3xl rounded-full"
//       />
//       <motion.div
//         animate={{ x: [0, -40, 0], y: [0, -30, 0] }}
//         transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
//         className="absolute bottom-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-emerald-500/10 blur-3xl rounded-full"
//       />

//       <div className="relative z-10 max-w-7xl w-full px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center py-8">
//         {/* TEXT CONTENT */}
//         <div className="text-white order-2 lg:order-1">
//           <motion.span
//             variants={textVariant}
//             initial="hidden"
//             animate="visible"
//             custom={0}
//             className="inline-block mb-3 sm:mb-4 px-3 sm:px-4 py-1 text-xs sm:text-sm tracking-widest uppercase rounded-full bg-white/10 font-bold backdrop-blur"
//           >
//             Premium Collection
//           </motion.span>

//           <motion.h1
//             variants={textVariant}
//             initial="hidden"
//             animate="visible"
//             custom={1}
//             className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif leading-snug sm:leading-tight"
//           >
//             Luxury That
//             <br />
//             <span className="text-amber-500 drop-shadow-[0_0_20px_rgba(245,158,11,0.6)]">
//               Speaks Style
//             </span>
//           </motion.h1>

//           <motion.p
//             variants={textVariant}
//             initial="hidden"
//             animate="visible"
//             custom={2}
//             className="mt-4 sm:mt-6 text-gray-300 text-sm sm:text-base leading-relaxed max-w-full md:max-w-lg"
//           >
//             Elevate your everyday look with handcrafted handbags that blend
//             tradition, elegance, and modern fashion.
//           </motion.p>

//           <motion.div
//             variants={textVariant}
//             initial="hidden"
//             animate="visible"
//             custom={3}
//             className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4"
//           >
//             <motion.div 
//               whileHover={{ scale: 1.08 }} 
//               whileTap={{ scale: 0.95 }} 
//               className="w-full sm:w-auto"
//             >
//               <Link
//                 to="/shop"
//                 className="bg-amber-600 hover:bg-amber-700 transition px-6 sm:px-8 py-3 rounded-full text-sm uppercase tracking-wide shadow-xl w-full text-center inline-block"
//               >  Shop Now
//               </Link>
//             </motion.div>


//           </motion.div>
//         </div>

//         {/* IMAGE CARD - Order first on mobile */}
//         <motion.div
//           initial={{ opacity: 0, y: 80 }}
//           animate={{ opacity: 1, y: [0, -12, 0] }}
//           transition={{
//             opacity: { duration: 1 },
//             y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
//           }}
//           className="relative order-1 lg:order-2 px-4 sm:px-0"
//         >
//           <div className="absolute inset-0 bg-white/10 backdrop-blur-xl rounded-2xl sm:rounded-3xl border border-white/20"></div>

//           <img
//             src="https://image2url.com/r2/default/images/1768804167814-4c58104f-4415-49ec-9bbb-99b97fe39508.jpg"
//             alt="Luxury Handbag"
//             className="relative z-10 rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-md mx-auto lg:max-w-full"
//           />
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;|



import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const textVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.8,
      ease: "easeOut",
    },
  }),
};

const slides = [
  {
    title: "Luxury That",
    highlight: "Speaks Style",
    image:
      "https://image2url.com/r2/default/images/1769162236420-843bf00a-1a0c-4903-a20e-caeef5420e79.jpg",
  },
  {
    title: "Handcrafted",
    highlight: "Elegance",
    image:
      "https://image2url.com/r2/default/images/1769161871969-ca26edb9-f210-469f-a969-4ab71debf78f.jpg",
  },
  {
    title: "Timeless",
    highlight: "Fashion",
    image:
      "https://image2url.com/r2/default/images/1769161979998-4bf5f653-8a70-4e8a-a05d-a3af4db7070d.jpg",
    description: "Luxury silver handbag with crystal stones, perfect for evening parties, receptions, and special occasions",
  },
  {
    title: "Timeless",
    highlight: "Fashion",
    image:
      "https://image2url.com/r2/default/images/1769162117580-121b3551-4e26-4c0f-a0df-a082c82c9bf9.jpg",
    description: "Stylish white pearl handbag with tassel detailing, ideal for bridal, festive, and traditional outfits.",
  },
  {
    title: "Pink Floral Beaded Handbag",
    highlight: "Fashion",
    image:
      "https://image2url.com/r2/default/images/1769162134650-7a5f0e8f-33cb-49fa-9abd-97e3d05ecfdd.jpg",
    description: "Elegant pink beaded handbag, perfect for weddings and parties.",

  },
];

const HeroCarousel = () => {
  return (
    <section className="relative min-h-screen bg-gray-900 overflow-hidden sm:mt-16 pt-20 sm:pt-0">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 4500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        className="h-full"
      >
        {slides.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="relative min-h-screen flex items-center justify-center">
              {/* Glow */}
              <motion.div
                animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
                transition={{ duration: 12, repeat: Infinity }}
                className="absolute -top-32 -left-32 w-96 h-96 bg-amber-500/20 blur-3xl rounded-full"
              />

              <div className="relative z-10 max-w-7xl w-full px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* TEXT */}
                <div className="text-white order-2 lg:order-1">
                  <motion.span
                    variants={textVariant}
                    initial="hidden"
                    animate="visible"
                    custom={0}
                    className="inline-block mb-4 px-4 py-1 text-sm tracking-widest uppercase rounded-full bg-white/10 font-bold"
                  >
                    Premium Collection
                  </motion.span>

                  <motion.h1
                    variants={textVariant}
                    initial="hidden"
                    animate="visible"
                    custom={1}
                    className="text-4xl md:text-6xl font-serif leading-tight"
                  >
                    {item.title}
                    <br />
                    <span className="text-amber-500 drop-shadow-[0_0_20px_rgba(245,158,11,0.6)]">
                      {item.highlight}
                    </span>
                  </motion.h1>

                  <motion.p
                    variants={textVariant}
                    initial="hidden"
                    animate="visible"
                    custom={2}
                    className="mt-6 text-gray-300 max-w-lg"
                  >
                    {item.description}
                  </motion.p>

               <motion.div
  variants={textVariant}
  initial="hidden"
  animate="visible"
  custom={3}
  className="mt-8 flex flex-col sm:flex-row gap-4 sm:gap-5"
>
  {/* SHOP NOW */}
  <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}>
    <Link
      to="/shop"
      className="inline-block w-full sm:w-auto bg-amber-600 hover:bg-amber-700 transition px-8 py-3 rounded-full text-sm uppercase tracking-wide shadow-xl text-center"
    >
      Shop Now
    </Link>
  </motion.div>

  {/* CONTACT US */}
  <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}>
    <Link
      to="/contact-us"
      className="inline-block w-full sm:w-auto border border-amber-500 text-amber-400 hover:bg-amber-600 hover:text-white transition px-8 py-3 rounded-full text-sm uppercase tracking-wide shadow-xl text-center"
    >
      Contact Us
    </Link>
  </motion.div>
</motion.div>


                </div>

                {/* IMAGE */}
                <motion.div
                  initial={{ opacity: 0, y: 80 }}
                  animate={{ opacity: 1, y: [0, -12, 0] }}
                  transition={{
                    opacity: { duration: 1 },
                    y: { duration: 6, repeat: Infinity },
                  }}
                  className="relative order-1 lg:order-2"
                >
                  <div className="absolute inset-0 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20"></div>

                  <img
                    src={item.image}
                    alt="Luxury Bag"
                    className="relative z-10 rounded-3xl shadow-2xl w-full max-w-md mx-auto"
                  />
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default HeroCarousel;
