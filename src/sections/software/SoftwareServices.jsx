import React from "react";
import { Link } from "react-router-dom"; // Import Link for routing
import S1 from "./images/S1.png";
import S2 from "./images/S2.png";
import S3 from "./images/S3.png";
import S4 from "./images/S4.png";
import S5 from "./images/S5.png";

const SoftwareServices = () => {
  const services = [
    {
      title: "IT Consulting and Management",
      description:
        "We have dedicated personnel to cater to your IT consulting and management needs.",
      img: S1,
    },
    {
      title: "Software Development",
      description:
        "Our team has extensive experience in software development—from accounting and payroll systems to other in-house software and programs to help boost your business.",
      img: S2,
    },
    {
      title: "SAP Software Solutions",
      description:
        "SAP is a leading enterprise software used primarily for business analytics and forecasting. We have helped many organizations with their SAP requirements, including deployment, migration, and enhancement.",
      img: S3,
    },
    {
      title: "Website Design and Development",
      description:
        "Websites are now an integral part of any business. We design and build websites for various industries.",
      img: S4,
    },
    {
      title: "Warehouse Management System (WMS)",
      description:
        "Track every stock move from purchase to warehouse bin to sales order. Trace lots and serial numbers everywhere in your supply chain.",
      img: S5, // Assuming same image for simplicity, replace with the actual image if different
    },
  ];

  return (
    <section className="w-full mx-auto py-12 bg-gray-50 dark:bg-gray-900 dark:text-white">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold border-b-4 border-orange-600 dark:border-orange-600 inline-block py-2">
          Our Services
        </h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
          Specializing in cutting-edge software and IT services for modern
          businesses.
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
              state={{ inquireType: "software", title: service.title }}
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

export default SoftwareServices;
