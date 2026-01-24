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

const FeaturedProduct = () => {
  const originalPrice = 899;
  const discountedPrice = 649;
  const discountPercent = Math.round(
    ((originalPrice - discountedPrice) / originalPrice) * 100
  );

  return (
    <section className="bg-gray-900 py-24 overflow-hidden">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2">

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.03 }}
          className="relative overflow-hidden rounded-3xl"
        >
          {/* OFFER BADGE */}
          <span className="absolute left-4 top-4 z-10 rounded-full bg-orange-500 px-4 py-1 text-xs font-bold text-white shadow-lg">
            {discountPercent}% OFF
          </span>

          <img
            src="https://image2url.com/r2/default/images/1768884947203-4dd0bbcd-dc26-441f-963c-41dd102b36e1.jpg"
            alt="Royal Black Embroidered Potli Bag"
            className="h-full w-full object-cover"
          />
        </motion.div>

        {/* CONTENT */}
        <div>
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            className="font-serif text-4xl font-semibold text-orange-400"
          >
            ✨ Royal Black Embroidered Potli Bag
          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={2}
            className="mt-5 max-w-lg text-sm leading-relaxed text-white"
          >
            Luxurious black potli bag featuring intricate embroidery and hanging
            embellishments, ideal for parties, receptions, and traditional
            celebrations.
          </motion.p>

          {/* PRICE */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={3}
            className="mt-6 flex items-center gap-4"
          >
            <span className="font-serif text-2xl font-bold text-white">
              ₹ {discountedPrice}
            </span>

            <span className="text-sm text-gray-400 line-through">
              ₹ {originalPrice}
            </span>

            <span className="rounded-full bg-orange-500/20 px-3 py-1 text-xs font-semibold text-orange-400">
              Limited Offer
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProduct;
