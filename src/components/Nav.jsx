// Updated Nav.jsx with New Design Only
import { useState, useRef, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUsersGear,
  faCashRegister,
  faCar,
  faChevronDown,
  faBars,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

import { navLinks } from "../constants";
import { headerLogo } from "../assets/images";

const Nav = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const solutionsRef = useRef(null);

  const handleNavigation = (href) => {
    setMenuOpen(false);
    if (href.startsWith("#")) {
      navigate("/");
      setTimeout(() => {
        document
          .getElementById(href.slice(1))
          ?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      navigate(href);
    }
  };

  const toggleSolutions = (e) => {
    e.stopPropagation();
    setSolutionsOpen(!solutionsOpen);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        solutionsRef.current &&
        !solutionsRef.current.contains(event.target)
      ) {
        setSolutionsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <header className="px-4 sm:px-8 py-4 fixed top-0 z-50 w-full bg-black/50 backdrop-blur-lg border-b border-gray-800">
        <nav className="flex justify-between items-center max-w-7xl mx-auto">
          <Link to="/" className="flex items-center gap-3 group">
            <img src={headerLogo} alt="logo" className="w-[40px] h-[40px]" />
            <span className="font-semibold text-xl text-white">
              Ichthus Technology
            </span>
          </Link>

          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((item) => (
              <li key={item.label}>
                <button
                  onClick={() => handleNavigation(item.href)}
                  className="font-medium text-gray-300 hover:text-orange-500 transition-colors duration-300"
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li className="relative" ref={solutionsRef}>
              <button
                onClick={toggleSolutions}
                className="font-medium text-gray-300 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2"
              >
                Solutions
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className={`transition-transform duration-300 ${
                    solutionsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {solutionsOpen && (
                <ul className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-72 bg-gray-900 border border-gray-700 rounded-lg shadow-xl p-2">
                  {[
                    {
                      path: "/hr7",
                      icon: faUsersGear,
                      label: "Human Resource System (HR7)",
                    },
                    {
                      path: "/pos",
                      icon: faCashRegister,
                      label: "Point of Sales (POS)",
                    },
                    {
                      path: "/parkingSystem",
                      icon: faCar,
                      label: "Parking System",
                    },
                  ].map((sol) => (
                    <li key={sol.path}>
                      <button
                        onClick={() => {
                          handleNavigation(sol.path);
                          setSolutionsOpen(false);
                        }}
                        className="w-full text-left flex items-center gap-4 px-4 py-3 text-gray-300 hover:bg-orange-500/10 hover:text-orange-500 rounded-md transition-colors duration-200"
                      >
                        <FontAwesomeIcon icon={sol.icon} className="w-5 h-5" />
                        <span>{sol.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          </ul>

          <a
            href="https://itshop.ph/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:block bg-orange-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-orange-600 transition-all duration-300 shadow-lg shadow-orange-500/20"
          >
            Explore Store
          </a>

          <div className="lg:hidden">
            <button onClick={() => setMenuOpen(true)} className="text-white">
              <FontAwesomeIcon icon={faBars} size="lg" />
            </button>
          </div>
        </nav>
      </header>

      <div
        className={`fixed inset-0 bg-black z-50 transform ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        } transition-transform duration-300 ease-in-out lg:hidden`}
      >
        <div className="flex justify-between items-center p-4 border-b border-gray-800">
          <span className="font-semibold text-xl text-white">
            Ichthus Technology
          </span>
          <button onClick={() => setMenuOpen(false)} className="text-white">
            <FontAwesomeIcon icon={faXmark} size="xl" />
          </button>
        </div>
        <ul className="flex flex-col items-center justify-center h-full gap-8 -mt-16">
          {navLinks.map((item) => (
            <li key={item.label}>
              <button
                onClick={() => handleNavigation(item.href)}
                className="text-2xl font-semibold text-gray-300 hover:text-orange-500 transition-colors duration-300"
              >
                {item.label}
              </button>
            </li>
          ))}
          <li className="text-center">
            <h3 className="text-2xl font-semibold text-gray-300 mb-4">
              Solutions
            </h3>
            <ul className="space-y-4">
              {[
                { path: "/hr7", label: "Human Resource System" },
                { path: "/pos", label: "Point of Sales" },
                { path: "/parkingSystem", label: "Parking System" },
              ].map((sol) => (
                <li key={sol.path}>
                  <button
                    onClick={() => handleNavigation(sol.path)}
                    className="text-xl text-gray-400 hover:text-orange-500"
                  >
                    {sol.label}
                  </button>
                </li>
              ))}
            </ul>
          </li>
          <li>
            <a
              href="https://itshop.ph/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block bg-orange-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-600 transition-all duration-300"
            >
              Explore Store
            </a>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Nav;
