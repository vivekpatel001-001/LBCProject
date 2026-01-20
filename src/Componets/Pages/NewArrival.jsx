import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const fadeUp = {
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

const NewArrival = () => {
  return (
    <section className="bg-gray-900 py-24 overflow-hidden">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2">

        {/* CONTENT */}
        <div>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-white "
          >
            New Arrival
          </motion.p>

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            className="font-serif text-4xl font-semibold text-orange-400"
          >
✨ Emerald Handcrafted Fringe Potli Bag          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={2}
            className="mt-5 max-w-lg text-sm leading-relaxed text-white"
          >
            Elegant green handcrafted potli bag with rich bead fringes and premium detailing, perfect for weddings, festive occasions, and ethnic outfits.
          </motion.p>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={3}
            className="mt-6 font-serif text-lg text-white font-bold ]"
          >
            ₹4,100
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={4}
            className="mt-8 flex gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 rounded-md bg-[#8c1d2c] px-6 py-3 text-sm font-medium text-white hover:bg-[#741824]"
            >
              View Details <ArrowRight size={16} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-md border border-[#e6ddd3] px-6 py-3 text-sm font-medium text-white hover:bg-[#f3eee9] hover:text-black"
            >
              Browse All
            </motion.button>
          </motion.div>
        </div>

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.03 }}
          className="overflow-hidden rounded-3xl"
        >
          <img
            src="https://image2url.com/r2/default/images/1768885003823-e30fe29a-1c3f-4f16-b792-e0ee07cd91d4.jpg"
            alt="Blue Crochet Potli"
            className="h-full w-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default NewArrival;
