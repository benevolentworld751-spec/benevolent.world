import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";
import defaultAvatar from "../assets/about.jpg";
import { useSelector } from "react-redux";
import { FaChevronDown, FaPlane } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPackageOpen, setIsPackageOpen] = useState(false);

  const { currentUser } = useSelector((state) => state.user);
  const location = useLocation();
  const activeLink = location.pathname;

  const API_URL =
    import.meta.env.MODE === "development"
      ? "http://localhost:5000"
      : import.meta.env.VITE_SERVER_URL;

  const linkClass = (path) =>
    `hover:underline hover:scale-105 transition-all duration-150 ${
      activeLink === path ? "underline text-orange-500" : ""
    }`;

  const getUserImage = () => {
    if (!currentUser?.avatar) return defaultAvatar;
    return currentUser.avatar.startsWith("http")
      ? currentUser.avatar
      : `${API_URL}/images/${currentUser.avatar}`;
  };

  const profilePath =
    currentUser?.user_role === 1 ? "/profile/admin" : "/profile/user";

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <Link to="/" className="flex items-center space-x-2">
            <img
              src={logo}
              alt="Benevolent Logo"
              className="w-12 h-12 object-contain"
            />
            <div className="leading-tight">
              <p className="text-xl font-bold text-gray-800">
                <span className="text-blue-700">Benevolent</span>
              </p>
              <p className="text-gray-600 text-sm -mt-1">World Travel</p>
            </div>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-800 focus:outline-none"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          <ul className="flex space-x-6">
            <li>
              <Link to="/home" className="text-gray-600 hover:text-blue-600">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-gray-600 hover:text-blue-600">
                About
              </Link>
            </li>
            <li className="relative">
              <button
                onClick={() => setIsPackageOpen((prev) => !prev)}
                className="flex items-center gap-2 text-gray-600 hover:text-blue-600 focus:outline-none"
              >
                Packages
                <FaChevronDown
                  className={`transition-transform duration-300 ${
                    isPackageOpen ? "rotate-180" : "rotate-0"
                  }`}
                  size={14}
                />
              </button>

              {isPackageOpen && (
                <div className="absolute left-0 mt-2 w-52 bg-white shadow-lg rounded-lg transition-all duration-200 z-50">
                  <Link
                    to="/packages/domestic"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-100 rounded-t-lg"
                    onClick={() => setIsPackageOpen(false)}
                  >
                    Domestic Packages
                  </Link>
                  <Link
                    to="/packages/international"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-100 rounded-b-lg"
                    onClick={() => setIsPackageOpen(false)}
                  >
                    International Packages
                  </Link>
                </div>
              )}
            </li>

            {/* ✈️ Flight Link */}
            <li>
              <Link
                to="/flights"
                className={`flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-800 transition-colors duration-200 ${
                  activeLink === "/flights" ? "underline text-orange-500" : ""
                }`}
              >
                <FaPlane size={14} className="inline" />
                Flights
              </Link>
            </li>

            <li>
              <Link to="/blog" className="text-gray-600 hover:text-blue-600">
                Blogs
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-gray-600 hover:text-blue-600">
                Contact
              </Link>
            </li>
          </ul>

          <Link
            to="/search"
            className="bg-blue-300 hover:bg-blue-700 text-white font-semibold py-2 px-5 rounded-full transition-colors duration-300"
          >
            Book Now
          </Link>

          <div className="flex-1 flex justify-end items-center">
            {currentUser ? (
              <Link to={profilePath}>
                <img
                  src={getUserImage()}
                  alt="avatar"
                  className="border w-10 h-10 border-white rounded-full object-cover"
                />
              </Link>
            ) : (
              <Link
                className="bg-orange-300 text-white px-8 py-2 rounded-full border border-gray-100"
                to="/login"
              >
                Login
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white py-4 shadow-md animate-slideDown">
            <ul className="flex flex-col items-center space-y-4">
              <li>
                <Link
                  to="/home"
                  onClick={() => setIsOpen(false)}
                  className="text-gray-700 hover:text-blue-600 text-lg"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  onClick={() => setIsOpen(false)}
                  className="text-gray-700 hover:text-blue-600 text-lg"
                >
                  About
                </Link>
              </li>
              <li className="flex flex-col items-center">
                <span className="text-gray-700 text-lg font-semibold">
                  Packages
                </span>
                <Link
                  to="/packages/domestic"
                  onClick={() => setIsOpen(false)}
                  className="text-gray-600 hover:text-blue-600 text-md"
                >
                  Domestic Packages
                </Link>
                <Link
                  to="/packages/international"
                  onClick={() => setIsOpen(false)}
                  className="text-gray-600 hover:text-blue-600 text-md"
                >
                  International Packages
                </Link>
              </li>

              {/* ✈️ Mobile Flight Link */}
              <li>
                <Link
                  to="/flights"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold text-lg"
                >
                  <FaPlane size={16} />
                  Flights
                </Link>
              </li>

              <li>
                <Link
                  to="/blog"
                  onClick={() => setIsOpen(false)}
                  className="text-gray-700 hover:text-blue-600 text-lg"
                >
                  Blogs
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="text-gray-700 hover:text-blue-600 text-lg"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/search"
                  onClick={() => setIsOpen(false)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-full transition-colors duration-300"
                >
                  Book Now
                </Link>
              </li>
              <li>
                {currentUser ? (
                  <Link to={profilePath} onClick={() => setIsOpen(false)}>
                    <div className="flex items-center gap-2">
                      <img
                        src={getUserImage()}
                        alt="avatar"
                        className="border w-10 h-10 object-cover border-white rounded-full"
                      />
                      <span>Profile</span>
                    </div>
                  </Link>
                ) : (
                  <Link
                    to="/login"
                    className={linkClass("/login")}
                    onClick={() => setIsOpen(false)}
                  >
                    Login
                  </Link>
                )}
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;