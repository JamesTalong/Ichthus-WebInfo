import React from "react";
import { Link } from "react-router-dom"; // Import Link for routing
import d1 from "./images/d1.png";
import d2 from "./images/d2.png";
import d3 from "./images/d3.png";
import d4 from "./images/d4.png";
import d5 from "./images/d5.png";
import d6 from "./images/d6.png";
import d7 from "./images/d7.png";

const HardwareServices = () => {
  const services = [
    {
      title: "Hardware Provisioning",
      description:
        "We can fulfill all your major hardware needs – from assessment, provisioning, installation, troubleshooting, up to maintenance.",
      img: d1,
    },
    {
      title: "IT Managed Services",
      description:
        "Offload your IT requirements to our team so you can focus on your core business.",
      img: d2,
    },
    {
      title: "Networking Solutions",
      description:
        "Support your growing business with a robust, secure, and reliable network system.",
      img: d3,
    },
    {
      title: "Biometrics & Door Access Control",
      description:
        "Enhance your company's on-site security and establish an efficient timekeeping system through a state-of-the-art biometrics system.",
      img: d4,
    },
    {
      title: "Mounting of Projectors & Screen Walls",
      description:
        "We design and set up projectors and screen walls for offices, schools, retail, sports centers, and home cinemas.",
      img: d5,
    },
    {
      title: "PABX / INTERCOM System",
      description:
        "An ideal solution for big businesses and organizations, we set up telephony and communication systems at a competitive price.",
      img: d6,
    },
    {
      title: "CCTV Installation",
      description:
        "CCTV cameras can foster a safer home or office environment. We offer affordable options that feature remote monitoring and controls.",
      img: d7,
    },
  ];

  return (
    <section className="w-full mx-auto py-12 bg-gray-50 dark:bg-gray-900 dark:text-white">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold border-b-4 border-orange-600 dark:border-orange-600 inline-block py-2">
          Our Services
        </h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
          Delivering top-notch IT solutions for your business needs.
        </p>
      </div>

      {/* Map through the services to create two columns */}
      {services.map((service, index) => (
        <div
          key={index}
          className={`max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between my-8 p-4 shadow-lg rounded-lg bg-white dark:bg-gray-800 
          ${index % 2 === 0 ? "md:flex-row-reverse" : ""} 
          `}
        >
          <div className="md:w-1/2 lg:w-5/12 overflow-hidden rounded-lg shadow-md">
            <img
              className="transform hover:scale-105 transition duration-300 ease-in-out"
              src={service.img}
              alt={`Service ${index + 1}`}
            />
          </div>
          <div className="md:w-1/2 lg:w-6/12 md:ml-8 mt-6 md:mt-0">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              {service.title}
            </h2>
            <p className="text-md text-gray-700 dark:text-gray-400 mb-6">
              {service.description}
            </p>

            {/* Contact Us button for all services with orange styling */}
            <Link
              to="/contact-us"
              state={{ inquireType: "hardware", title: service.title }}
              className="inline-block px-6 py-2 text-sm font-medium text-white bg-orange-600 rounded-md hover:bg-orange-700 transition-colors duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      ))}
    </section>
  );
};

export default HardwareServices;
