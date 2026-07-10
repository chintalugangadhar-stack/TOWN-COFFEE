import { motion } from "framer-motion";
import { FaCoffee } from "react-icons/fa";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <FaCoffee className="text-yellow-500 text-3xl" />

          <h1 className="text-2xl font-bold text-white">
            Town Cafe
          </h1>
        </div>


        {/* Menu */}
        <div className="hidden md:flex gap-8 text-white">

          <span className="cursor-pointer hover:text-yellow-400">
            Home
          </span>

          <span className="cursor-pointer hover:text-yellow-400">
            Menu
          </span>

          <span className="cursor-pointer hover:text-yellow-400">
            Gallery
          </span>

          <span className="cursor-pointer hover:text-yellow-400">
            About
          </span>

        </div>


        {/* Button */}
        <button className="
          bg-yellow-500 
          text-black
          px-6
          py-3
          rounded-full
          font-semibold
          hover:bg-yellow-400
          transition
        ">
          Reserve Table
        </button>


      </div>
    </motion.nav>
  );
};

export default Navbar;