import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { headerLogo } from "../assets/images";

const Footer = () => {
  const date = new Date();
  const year = date.getFullYear();
  const navigate = useNavigate();
  const location = useLocation();

  // Scroll to the top when the route changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const handleScrollToSection = (sectionId) => {
    navigate("/"); // Navigate back to home page
    setTimeout(() => {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100); // Give React Router time to finish navigation before scrolling
  };

  return (
    <footer className="bg-gray-100 border-t-2 border-gray-200">
      <div className="mx-auto w-full max-w-screen-xl px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Section */}
          <div>
            <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase">
              Company
            </h2>
            <ul className="text-gray-600 space-y-4">
              <li>
                <button
                  onClick={() => handleScrollToSection("about-us")}
                  className="hover:underline"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollToSection("services")}
                  className="hover:underline"
                >
                  Services
                </button>
              </li>
              <li>
                <Link to="/delivery" className="hover:underline">
                  Delivery and Services
                </Link>
              </li>
            </ul>
          </div>
          {/* Help Center Section */}
          <div>
            <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase">
              Help Center
            </h2>
            <ul className="text-gray-600 space-y-4">
              <li>
                <a
                  href="https://www.facebook.com/IchthusTechnology"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  Facebook
                </a>
              </li>
              <li>
                <Link to="/contact-us" className="hover:underline">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/paymentFAQ" className="hover:underline">
                  Payment FAQs
                </Link>
              </li>
              <li>
                <Link to="/warrantyInformation" className="hover:underline">
                  Warranty Information
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Section */}
          <div>
            <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase">
              Legal
            </h2>
            <ul className="text-gray-600 space-y-4">
              <li>
                <Link to="/privacyPolicy" className="hover:underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:underline">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/purchasePolicies" className="hover:underline">
                  Purchase Policies
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Download Section */}
          <div>
            <div className="flex flex-col items-start md:flex-row md:space-x-4">
              <a href="/" className="mb-2 md:mb-0 ml-10 md:ml-0">
                <img
                  src={headerLogo}
                  alt="Ichthus Technology Logo"
                  className="w-12 h-auto"
                />
              </a>
              <h2 className="text-sm font-semibold md:mt-3 text-gray-900 uppercase">
                Ichthus Technology
              </h2>
            </div>
            <div className="text-gray-700 mb-4 text-xs font-extralight">
              <p>
                <b>28.C Arellano Brgy San Agustin, Malabon City</b>
              </p>
              <div className="mt-1 xl:ml-12">itshop@ichthustechnology.com</div>
            </div>

            <div className="ml-0 space-y-1 text-sm text-gray-700 flex flex-col md:flex-row md:space-x-4 md:justify-between w-full">
              <p className="text-xs flex-1">
                <strong>Batangas Branch:</strong>
                <br />
                <strong> Mobile:</strong> <br />
                0967 690 2500 <br /> 0968 572 0481
                <br /> <strong>Landline:</strong>
                <br />
                (043) 341-9524
              </p>
              <p className="text-xs flex-1">
                <strong>Malabon Branch:</strong>
                <br /> <strong>Mobile:</strong> 0945 507 2005 <br />{" "}
                <strong>Landline:</strong> 8-351-38-21
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-container mx-auto border-t-[1px] pt-10 pb-6">
        <p className="text-titleFont font-normal text-center flex md:items-center justify-center text-lightText duration-200 text-xs">
          <span className="text-xs mr-[1px] mt-[2px] md:mt-0 text-center hidden md:inline-flex"></span>
          Copyright © {year} Ichthus All rights reserved. |
          <a
            href="https://www.facebook.com/IchthusTechnology"
            target="_blank"
            rel="noreferrer"
            className="text-xs"
          >
            <span className="ml-1 font-medium group-hover:text-primeColor">
              Ichthus Technology Powered By Query Solutions
            </span>
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
