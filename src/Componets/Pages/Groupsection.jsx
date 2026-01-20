import { Sparkles, Gem, Heart, Award } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Sparkles,
    title: "Handcrafted Excellence",
    desc: "Each piece is meticulously crafted by skilled artisans with generations of expertise.",
  },
  {
    icon: Gem,
    title: "Premium Materials",
    desc: "We source only the finest silks, beads, and embellishments from across India.",
  },
  {
    icon: Heart,
    title: "Made with Love",
    desc: "Every stitch tells a story of passion and dedication to the craft.",
  },
  {
    icon: Award,
    title: "Heritage Designs",
    desc: "Traditional patterns reimagined for the modern woman.",
  },
];

const CraftsmanshipSection = () => {
  return (
    <section className="bg-[#faf7f3] py-24">
      <div className="mx-auto max-w-7xl px-6 text-center">
        
        {/* Top Heading */}
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#9b1c31]">
          Our Promise
        </p>

        <h2 className="font-serif text-4xl font-semibold text-[#1f1f1f] md:text-5xl">
          The Art of Craftsmanship
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#6b625a]">
          Carrying Heritage, Defining Elegance — where every piece is a celebration of Indian artistry
        </p>

        {/* Cards */}
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 15px 25px rgba(0,0,0,0.2)",
              }}
              className="rounded-2xl border border-[#efe6dc] bg-[#fdfaf6] px-6 py-10 cursor-pointer transition-colors duration-300 hover:bg-[#fbe9e7]"
            >
              <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#f1e6dd] text-[#9b1c31] transition-colors duration-300 group-hover:bg-[#9b1c31] group-hover:text-white">
                <item.icon size={22} />
              </div>

              <h3 className="font-serif text-lg font-medium text-[#1f1f1f] transition-colors duration-300 hover:text-[#9b1c31]">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#6b625a] transition-colors duration-300 group-hover:text-[#9b1c31]">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CraftsmanshipSection;
