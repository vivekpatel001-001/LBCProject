import React from "react";
import { motion } from "framer-motion";

const LuxurySection = () => {
  return (
    <section className="bg-gradient-to-r from-[#0f0f0f] via-[#1a1a1a] to-[#0f0f0f] text-white min-h-screen flex items-center py-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h4
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="uppercase tracking-widest text-rose-500 mb-3"
          >
            No Login • No Signup Required
          </motion.h4>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-4xl md:text-6xl font-bold leading-tight mb-6"
          >
            Explore Luxury <br /> Without Any Login
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-gray-400 mb-8 text-lg"
          >
            Enjoy a seamless luxury experience. Browse freely — no account, no barriers, just elegance.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.1, backgroundColor: "#f43f5e", boxShadow: "0 10px 20px rgba(244,63,94,0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-rose-700 hover:bg-rose-800 px-6 py-3 rounded-full font-medium transition"
            >
              Explore Collection
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1, borderColor: "#fff", boxShadow: "0 10px 20px rgba(255,255,255,0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="border border-gray-500 hover:border-white px-6 py-3 rounded-full font-medium transition"
            >
              Contact Us
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Right Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
          }}
          className="grid grid-cols-2 gap-6"
        >
          {[
            { title: "No Login Needed", desc: "Browse freely without creating any account." },
            { title: "Elegant Design", desc: "Luxury visuals with modern aesthetics." },
            { title: "Trusted Brand", desc: "Quality products loved by customers." },
            { title: "Instant Support", desc: "Direct contact without any login." },
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0 }
              }}
              whileHover={{ scale: 1.08, boxShadow: "0 15px 30px rgba(255,255,255,0.15)" }}
              className="bg-[#1f1f1f] p-6 rounded-3xl shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default LuxurySection;
