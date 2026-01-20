import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const collections = [
  {
    title: "Wedding Collection",
    count: "12 Products",
    img: "https://image2url.com/r2/default/images/1768743334175-e670bd3e-4950-4f67-9c51-a0237485a977.jpg",
    link: "/collections",
  },
  {
    title: "Festive Favorites",
    count: "10 Products",
    img: "https://image2url.com/r2/default/images/1768743317446-0f153574-b383-4bcb-9a62-b4858320ab8e.jpg",
    link: "/collections",
  },
  {
    title: "Luxury Line",
    count: "15 Products",
    img: "https://image2url.com/r2/default/images/1768743345551-78b2c147-4f50-4067-9355-8b2d03e1c086.jpg",
    link: "/collections",
  },
  {
    title: "Evening Elegance",
    count: "10 Products",
    img: "https://image2url.com/r2/default/images/1768743326390-59cc3fd6-a067-449b-ad68-df1dbdd806da.jpg",
    link: "/collections",
  },
];

const containerVariant = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const Collections = () => {
  return (
    <section className="bg-[#faf7f3] py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 text-center">
        {/* Heading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#9b1c31]"
        >
          Browse By Style
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-serif text-4xl font-semibold text-[#1f1f1f]"
        >
          Our Collections
        </motion.h2>

        {/* Cards */}
        <motion.div
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {collections.map((item, i) => (
            <motion.div
              key={i}
              variants={cardVariant}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
            >
              {/* Make card clickable */}
              <Link to={item.link} className="absolute inset-0 z-10">
                <span className="sr-only">{item.title}</span>
              </Link>

              <img
                src={item.img}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 transition-opacity group-hover:bg-black/50" />

              {/* Text */}
              <div className="absolute bottom-6 left-6 text-left text-white z-20">
                <h3 className="font-serif text-lg">{item.title}</h3>
                <p className="mt-1 text-sm opacity-80">{item.count}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Collections;
