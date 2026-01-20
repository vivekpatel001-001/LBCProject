import React from "react";
import { motion } from "framer-motion";
import { 
  Star, 
  ShieldCheck, 
  Users, 
  Award,
  Sparkles,
  Heart
} from "lucide-react";

const AboutUs = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  const floatVariants = {
    animate: {
      y: [0, -15, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const stats = [
    { icon: Users, value: "10,000+", label: "Happy Customers", delay: 0.1 },
    { icon: Award, value: "150+", label: "Designs Created", delay: 0.2 },
    { icon: Star, value: "4.8/5", label: "Customer Rating", delay: 0.3 },
    { icon: ShieldCheck, value: "5 Years", label: "Crafting Excellence", delay: 0.4 },
  ];

  const values = [
    {
      icon: Heart,
      title: "Handcrafted with Love",
      description: "Each piece is meticulously crafted by skilled artisans who pour their heart into every stitch and bead."
    },
    {
      icon: Star,
      title: "Premium Quality",
      description: "We use only the finest materials - from luxurious fabrics to exquisite embellishments and durable hardware."
    },
    {
      icon: ShieldCheck,
      title: "Ethical Craftsmanship",
      description: "We support fair trade practices and ensure our artisans work in safe, respectful environments with fair wages."
    }
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-amber-50 py-16 sm:py-24">
      {/* Background decorative elements */}
      <motion.div
        animate={{ 
          rotate: 360,
          scale: [1, 1.05, 1]
        }}
        transition={{ 
          rotate: { duration: 25, repeat: Infinity, ease: "linear" },
          scale: { duration: 5, repeat: Infinity, ease: "easeInOut" }
        }}
        className="absolute top-10 left-10 w-64 h-64 sm:w-96 sm:h-96 bg-gradient-to-br from-amber-100/30 to-rose-100/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ 
          rotate: -360,
          scale: [1, 1.1, 1]
        }}
        transition={{ 
          rotate: { duration: 20, repeat: Infinity, ease: "linear" },
          scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }}
        className="absolute bottom-10 right-10 w-64 h-64 sm:w-96 sm:h-96 bg-gradient-to-tr from-rose-100/30 to-amber-100/20 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center justify-center gap-2 mb-4"
          >
            <Sparkles className="w-5 h-5 text-amber-500" />
            <span className="text-sm font-semibold tracking-widest uppercase bg-gradient-to-r from-amber-500 to-rose-500 bg-clip-text text-transparent">
              Our Story
            </span>
            <Sparkles className="w-5 h-5 text-rose-500" />
          </motion.div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif mb-6">
            Luxury That
            <span className="block mt-2">
              <span className="bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">
                Speaks Style
              </span>
            </span>
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
            Elevate your everyday look with handcrafted handbags that blend
            tradition, elegance, and modern fashion.
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              custom={stat.delay}
              whileHover={{ y: -5 }}
              className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-amber-100 to-rose-100 mb-4">
                <stat.icon className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent mb-2">
                {stat.value}
              </h3>
              <p className="text-sm font-medium text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative">
              <motion.div
                variants={floatVariants}
                animate="animate"
                className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-amber-500/10 to-rose-500/10 rounded-3xl blur-xl"
              />
              <div className="bg-gradient-to-br from-white to-amber-50 rounded-3xl p-8 sm:p-10 shadow-2xl border border-amber-100/50 relative z-10">
                <h2 className="text-2xl sm:text-3xl font-serif mb-6 text-gray-900">
                  Our <span className="text-amber-600">Journey</span>
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Born from a passion for timeless elegance and contemporary design, 
                  our journey began five years ago in a small workshop. What started 
                  as a dream to preserve traditional craftsmanship has evolved into 
                  a brand celebrated for its exquisite handbags that bridge heritage 
                  with modern sophistication.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Every collection we create is a tribute to the skilled artisans 
                  whose expertise transforms premium materials into wearable art. 
                  From ₹649 to ₹849, our handbags offer accessible luxury without 
                  compromising on quality or craftsmanship.
                </p>
                
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-8 inline-flex gap-2 items-center text-sm font-semibold text-amber-700 hover:text-amber-800 cursor-pointer"
                >
                  <span>Explore Our Story</span>
                  <motion.svg
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </motion.svg>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Values */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h2 className="text-2xl sm:text-3xl font-serif mb-8 text-center lg:text-left">
              Our <span className="text-rose-600">Values</span>
            </h2>
            
            <div className="space-y-6">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-white/40 backdrop-blur-sm hover:bg-white/60 transition-all duration-300 border border-white/20"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-amber-500/10 to-rose-500/10 flex items-center justify-center">
                      <value.icon className="w-6 h-6 text-amber-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{value.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 text-center"
        >
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-serif mb-6">
              Join Our <span className="text-amber-600">Community</span> of Style
            </h2>
            <p className="text-gray-600 mb-8">
              Discover why thousands of fashion enthusiasts trust us for their 
              perfect accessory, from ₹649 party clutches to ₹849 luxury handbags.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Explore Collection
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 border-2 border-amber-600 text-amber-600 rounded-full font-medium hover:bg-amber-50 transition-all duration-300"
              >
                Meet Our Artisans
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;