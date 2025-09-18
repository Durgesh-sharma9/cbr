import { Link } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Problem", path: "/problem" },
    { name: "Solution", path: "/solution" },
    { name: "About", path: "/about" },
  ];

  return (
    <nav className="bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-700 text-white shadow-lg fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          
          {/* Project Name on Left */}
          <motion.div
            className="text-lg md:text-xl font-bold tracking-wide"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            Cattle <span className="text-yellow-300">Breed Recognition</span>
          </motion.div>

          {/* Desktop Menu (right side) */}
          <ul className="hidden md:flex space-x-8 font-medium">
            {navItems.map((item, index) => (
              <motion.li
                key={item.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  to={item.path}
                  className="relative group"
                >
                  <span className="transition-colors duration-300 group-hover:text-yellow-300">
                    {item.name}
                  </span>
                  {/* Animated underline */}
                  <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </motion.li>
            ))}
          </ul>

          {/* Mobile Hamburger (right side) */}
          <button
            className="md:hidden focus:outline-none"
            onClick={() => setOpen(!open)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <motion.ul
          className="md:hidden bg-purple-800 space-y-4 px-6 py-6 text-lg font-medium text-right"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {navItems.map((item) => (
            <li key={item.name}>
              <Link
                to={item.path}
                className="block hover:text-yellow-300"
                onClick={() => setOpen(false)}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </motion.ul>
      )}
    </nav>
  );
}
