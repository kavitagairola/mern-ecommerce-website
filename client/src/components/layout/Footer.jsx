import {
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiPhone,
  FiMail,
  FiMapPin,
} from "react-icons/fi";

import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#FFF7F8] border-t border-[#EFE5E5]">

      {/* Newsletter Strip */}
      <div className="border-b border-[#EFE5E5]">

        <div className="max-w-[1400px] mx-auto px-5 py-10 flex flex-col lg:flex-row justify-between items-center gap-6">

          <div>
            <p className="uppercase tracking-[4px] text-[#E9899E] text-sm font-semibold mb-2">
              Stay Updated
            </p>

            <h2 className="text-3xl lg:text-4xl font-bold text-[#222]">
              Get 10% OFF on Your First Order
            </h2>

            <p className="text-gray-500 mt-2">
              Join our newsletter and never miss fashion updates.
            </p>
          </div>

          {/* Email */}
          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">

            <input
              type="email"
              placeholder="Enter your email"
              className="px-6 py-4 rounded-xl border border-[#EFE5E5] outline-none min-w-[300px]"
            />

            <button className="bg-[#E9899E] hover:bg-[#d9788d] transition text-white px-8 py-4 rounded-xl font-medium">
              Subscribe
            </button>

          </div>

        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-[1400px] mx-auto px-5 py-20">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12">

          {/* Brand */}
          <div>

            <h2 className="text-5xl tracking-[8px] font-light text-[#D4A373] mb-5">
              KAVITA
            </h2>

            <p className="text-gray-600 leading-8">
              Crafted for women who love elegance,
              confidence, and timeless fashion.
            </p>

            {/* Social */}
            <div className="flex gap-4 mt-8">

              <button className="w-11 h-11 rounded-full bg-[#FCEBEC] flex items-center justify-center text-[#E9899E] hover:bg-[#E9899E] hover:text-white transition">
                <FiFacebook />
              </button>

              <button className="w-11 h-11 rounded-full bg-[#FCEBEC] flex items-center justify-center text-[#E9899E] hover:bg-[#E9899E] hover:text-white transition">
                <FiInstagram />
              </button>

              <button className="w-11 h-11 rounded-full bg-[#FCEBEC] flex items-center justify-center text-[#E9899E] hover:bg-[#E9899E] hover:text-white transition">
                <FiTwitter />
              </button>

            </div>

          </div>

          {/* Shop */}
          <div>

            <h3 className="text-xl font-semibold text-[#222] mb-6">
              Shop
            </h3>

            <div className="flex flex-col gap-4 text-gray-600">

              <Link to="/">All Products</Link>
              <Link to="/">New Arrivals</Link>
              <Link to="/">Best Sellers</Link>
              <Link to="/">Sale</Link>

            </div>
          </div>

          {/* Customer Care */}
          <div>

            <h3 className="text-xl font-semibold text-[#222] mb-6">
              Customer Care
            </h3>

            <div className="flex flex-col gap-4 text-gray-600">

              <Link to="/">Contact Us</Link>
              <Link to="/">Shipping Policy</Link>
              <Link to="/">Return Policy</Link>
              <Link to="/">FAQs</Link>

            </div>
          </div>

          {/* Company */}
          <div>

            <h3 className="text-xl font-semibold text-[#222] mb-6">
              Company
            </h3>

            <div className="flex flex-col gap-4 text-gray-600">

              <Link to="/">About Us</Link>
              <Link to="/">Privacy Policy</Link>
              <Link to="/">Terms & Conditions</Link>

            </div>
          </div>

          {/* Contact */}
          <div>

            <h3 className="text-xl font-semibold text-[#222] mb-6">
              Contact Us
            </h3>

            <div className="flex flex-col gap-5 text-gray-600">

              <div className="flex items-center gap-3">
                <FiPhone className="text-[#E9899E]" />
                <span>+91 98765 43210</span>
              </div>

              <div className="flex items-center gap-3">
                <FiMail className="text-[#E9899E]" />
                <span>support@kavita.com</span>
              </div>

              <div className="flex items-start gap-3">
                <FiMapPin className="text-[#E9899E] mt-1" />
                <span>Delhi, India</span>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-[#EFE5E5]">

        <div className="max-w-[1400px] mx-auto px-5 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">

          <p>
            © 2026 KAVITA. All Rights Reserved.
          </p>

          <p>
            Secure Payments • Trusted Fashion Brand
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;