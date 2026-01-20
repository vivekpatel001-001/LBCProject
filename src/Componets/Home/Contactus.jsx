import React, { useState } from "react";
import emailjs from "emailjs-com";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { motion } from "framer-motion";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.email ||
      !formData.phone ||
      !formData.subject ||
      !formData.message
    ) {
      toast.error("❌ Please fill all fields");
      return;
    }

    setLoading(true);

    emailjs
      .send(
        "service_o7bnkyg",
        "template_ugutq9r",
        {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
        },
        "qwD19OJ9mx66XHRUx"
      )
      .then(
        () => {
          toast.success("✅ Message sent successfully");
          setFormData({
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            subject: "",
            message: "",
          });
          setLoading(false);
        },
        () => {
          toast.error("❌ Message failed to send");
          setLoading(false);
        }
      );
  };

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
    hidden: { y: 20, opacity: 0 },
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

  const buttonVariants = {
    initial: { scale: 1 },
    hover: { 
      scale: 1.02,
      transition: { type: "spring", stiffness: 300 }
    },
    tap: { scale: 0.98 }
  };

  const inputFocusVariants = {
    focus: { scale: 1.01 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4 sm:px-6 py-12">
      <ToastContainer 
        position="top-right" 
        autoClose={3000}
        toastClassName="rounded-lg shadow-lg"
      />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-2xl w-full bg-white p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl shadow-xl relative overflow-hidden"
      >
        {/* Decorative background elements */}
        <motion.div 
          animate={{ 
            rotate: 360,
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            rotate: { duration: 20, repeat: Infinity, ease: "linear" },
            scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br from-rose-100 to-pink-100 rounded-full opacity-50 blur-xl"
        />
        <motion.div 
          animate={{ 
            rotate: -360,
            scale: [1, 1.05, 1]
          }}
          transition={{ 
            rotate: { duration: 25, repeat: Infinity, ease: "linear" },
            scale: { duration: 5, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute -bottom-24 -left-24 w-48 h-48 bg-gradient-to-tr from-amber-100 to-yellow-100 rounded-full opacity-50 blur-xl"
        />

        {/* Content */}
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-center mb-8"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-rose-700 to-amber-600 bg-clip-text text-transparent">
              Contact Us
            </h2>
            <p className="text-gray-600 mt-2 text-sm sm:text-base">
              We'll get back to you within 24 hours
            </p>
          </motion.div>

          <motion.form 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            onSubmit={handleSubmit} 
            className="space-y-4 sm:space-y-5"
          >
            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div>
                <motion.input
                  whileFocus={inputFocusVariants.focus}
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full border border-gray-300 p-3 sm:p-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur-sm"
                />
              </div>
              <div>
                <motion.input
                  whileFocus={inputFocusVariants.focus}
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full border border-gray-300 p-3 sm:p-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur-sm"
                />
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <motion.input
                whileFocus={inputFocusVariants.focus}
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 sm:p-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur-sm"
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <motion.input
                whileFocus={inputFocusVariants.focus}
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 sm:p-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur-sm"
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <motion.input
                whileFocus={inputFocusVariants.focus}
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 sm:p-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur-sm"
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <motion.textarea
                whileFocus={inputFocusVariants.focus}
                name="message"
                placeholder="Your Message..."
                value={formData.message}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 sm:p-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur-sm h-32 sm:h-40 resize-none"
              />
            </motion.div>

            <motion.div variants={itemVariants} className="pt-2">
              <motion.button
                variants={buttonVariants}
                initial="initial"
                whileHover="hover"
                whileTap="tap"
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-rose-700 to-rose-600 text-white py-3.5 sm:py-4 rounded-xl font-medium text-sm sm:text-base shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed relative overflow-hidden group"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {loading ? (
                    <>
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                      />
                      Sending...
                    </>
                  ) : (
                    "Submit Message"
                  )}
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-rose-800 to-rose-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
              </motion.button>
            </motion.div>
          </motion.form>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-8 pt-6 border-t border-gray-200 text-center"
          >
            <p className="text-gray-600 text-sm">
              Prefer to call? <span className="font-medium text-rose-700">+91 8487987158 </span>
            </p>
            <p className="text-gray-500 text-xs mt-2">
              Typically respond within 2-4 hours
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default ContactPage;