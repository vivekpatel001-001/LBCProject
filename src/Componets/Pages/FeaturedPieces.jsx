// import { Link } from "react-router-dom";
// import { Star } from "lucide-react";
// import { motion } from "framer-motion";

// const products = [
//   {
//     title: "Golden Floral Fringe Bag",
//     desc: "Golden bag with floral fringe",
//     price: "₹699",
//     rating: 4.9,
//     img: "https://image2url.com/r2/default/images/1768714761119-bdc7849d-20f5-4082-ac46-986294515d7a.jpg",
//     badge: "New",
//   },
//   {
//     title: "Navy Crystal Beaded Bag",
//     desc: "Navy bag with crystal beads",
//     price: "₹699",
//     rating: 4.8,
//     img: "https://image2url.com/r2/default/images/1768714769194-0caff0a2-5e67-4074-9d3e-3d8ff51be8af.jpg",
//   },
//   {
//     title: "Black Crystal Fringe Bag",
//     desc: "Black bag with crystal fringe",
//     price: "₹699",
//     rating: 4.7,
//     img: "https://image2url.com/r2/default/images/1768714777674-0f464376-758c-4dcf-9131-39005b462219.jpg",
//   },
//   {
//     title: "Golden Crystal Cascade Bag",
//     desc: "Golden cascade crystal bag",
//     price: "₹699",
//     rating: 5.0,
//     img: "https://image2url.com/r2/default/images/1768714785678-c6036b6e-3534-49e5-b865-5830ebd1e9de.jpg",
//   },
// ];

// const container = {
//   hidden: {},
//   visible: {
//     transition: { staggerChildren: 0.15 },
//   },
// };

// const card = {
//   hidden: { opacity: 0, y: 40 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.7, ease: "easeOut" },
//   },
// };

// const FeaturedPieces = () => {
//   return (
//     <section className="bg-[#faf7f3] py-24 overflow-hidden">
//       <div className="mx-auto max-w-7xl px-6">

//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//           className="mb-12 flex items-center justify-between"
//         >
//           <div>
//             <p className="mb-1 text-xs font-semibold uppercase tracking-[0.25em] text-[#9b1c31]">
//               Curated Selection
//             </p>
//             <h2 className="font-serif text-3xl font-semibold text-[#1f1f1f]">
//               Featured Pieces
//             </h2>
//           </div>

//           <Link
//             to="/"
//             className="group flex items-center gap-2 rounded-full border border-[#e6ddd3] px-5 py-2 text-sm font-medium text-[#1f1f1f] hover:bg-[#f3eee9]"
//           >
//             View All
//             <span className="transition-transform group-hover:translate-x-1">→</span>
//           </Link>
//         </motion.div>

//         {/* Products */}
//         <motion.div
//           variants={container}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true }}
//           className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4"
//         >
//           {products.map((item, i) => (
//             <motion.div
//               key={i}
//               variants={card}
//               whileHover={{ y: -10 }}
//               className="group cursor-pointer"
//             >
//               {/* Image */}
//               <div className="relative overflow-hidden rounded-2xl bg-[#f1ede8]">
                
//                 {item.badge && (
//                   <motion.span
//                     initial={{ scale: 0 }}
//                     animate={{ scale: 1 }}
//                     transition={{ delay: 0.4 }}
//                     className="absolute left-4 top-4 z-10 rounded-full bg-[#9b1c31] px-3 py-1 text-xs text-white"
//                   >
//                     {item.badge}
//                   </motion.span>
//                 )}

//                 <img
//                   src={item.img}
//                   alt={item.title}
//                   className="h-[360px] w-full object-cover transition-transform duration-700 group-hover:scale-110"
//                 />

//                 {/* Premium overlay */}
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
//               </div>

//               {/* Info */}
//               <div className="mt-4 space-y-1">
//                 <h3 className="font-serif text-sm font-medium text-[#1f1f1f]">
//                   {item.title}
//                 </h3>

//                 <p className="text-xs text-[#6b625a]">
//                   {item.desc}
//                 </p>

//                 <div className="mt-2 flex items-center justify-between">
//                   <span className="text-sm font-medium text-[#1f1f1f]">
//                     {item.price}
//                   </span>

//                   <span className="flex items-center gap-1 text-xs text-[#6b625a]">
//                     <Star size={14} className="fill-[#c9a24d] text-[#c9a24d]" />
//                     {item.rating}
//                   </span>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default FeaturedPieces;
