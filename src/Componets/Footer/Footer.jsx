import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <footer className="bg-[#f7f1eb] text-[#5a4a42]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <Link to="/" className="text-2xl font-serif font-bold">
              LBC<span className="text-amber-700">LUXURY</span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-600">
              Handcrafted luxury bags that celebrate tradition and artistry.
              Each piece tells a story of skilled craftsmanship.
            </p>

            <div className="flex gap-4 mt-6 text-gray-600">
              <i className="fab fa-instagram cursor-pointer hover:text-black" />
              <i className="fab fa-facebook cursor-pointer hover:text-black" />
              <i className="fab fa-twitter cursor-pointer hover:text-black" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-medium mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-black cursor-pointer">
                <Link to="/shop">Shop All</Link>
              </li>
              <li className="hover:text-black cursor-pointer">
                <Link to="/collections">Wedding Collection</Link>
              </li>
              <li className="hover:text-black cursor-pointer">
                <Link to="/collections">Festive Favorites</Link>
              </li>
              <li className="hover:text-black cursor-pointer">
                <Link to="/collections">Featured</Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="font-medium mb-4">Customer Care</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-black cursor-pointer">Shipping</li>
              <li className="hover:text-black cursor-pointer">Product Care</li>
              <li className="hover:text-black cursor-pointer">FAQs</li>
              <li className="hover:text-black cursor-pointer"> <Link to="/contact-us">Contact Us</Link></li>
            </ul>
          </div>

          {/* Get in Touch */}
          <div>
            <h4 className="font-medium mb-4">Get in Touch</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <Mail size={16} /> luxurybatwa4@gmail.com
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} /> +91 8866704224
              </li>  <li className="flex items-center gap-2">
                <Phone size={16} /> +91 8487987158
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1" />
                Surat , Gujarat, India
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-300">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-600 gap-4">
          <p>© 2026 LBC . All rights reserved.</p>

          <p>
          <Link to="https://portfolio-v-ten.vercel.app/" target="blank">Made With ❤️ <span className="font-medium">Vivek Patel</span> </Link>  
          </p>

          <div className="flex gap-6">
            <span className="hover:text-black cursor-pointer">Privacy Policy</span>
            <span className="hover:text-black cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
