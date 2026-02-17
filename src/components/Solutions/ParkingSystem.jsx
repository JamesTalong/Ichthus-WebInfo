import React from "react";
import { Link } from "react-router-dom";
import { FaParking, FaCar, FaStopwatch, FaIdCard } from "react-icons/fa"; // Updated icons
import { Parking } from "../../assets/images";

const ParkingSystem = () => {
  return (
    <div>
      <div className="flex pt-16 px-6 md:px-20 items-center justify-center min-h-screen overflow-hidden">
        <div className="flex flex-col mt-20 gap-12 md:flex-row items-center max-w-7xl">
          <div className="w-full md:w-1/2 lg:pr-20">
            <h2 className="text-4xl lg:text-5xl text-center md:text-left text-orange-600 font-bold leading-snug">
              Smart Parking Management System
            </h2>
            <h3 className="mt-6 md:mt-10 text-lg lg:text-xl text-center md:text-left text-gray-600 font-light tracking-wide leading-relaxed">
              Automate and streamline your parking operations, improve customer
              experience, and manage parking spaces efficiently with our
              advanced parking solutions.
            </h3>
            <div className="mt-10 flex justify-center md:justify-start bg-orange">
              <Link
                to="/contact-us"
                state={{
                  inquireType: "solution",
                  title: "Parking System",
                }}
                className="w-full sm:w-auto px-8 py-3 rounded-lg font-semibold text-md bg-orange-600 hover:bg-orange-700 text-white transition-colors duration-300"
              >
                INQUIRE NOW
              </Link>
            </div>
          </div>
          <div className="w-full md:w-1/2 flex justify-center md:justify-end">
            <img
              src={Parking}
              alt="Parking System"
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>

      <div className="bg-gray-50 py-12 mb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Parking Solutions
            </h2>
            <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500">
              Efficient and smart solutions for parking management.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
            {/* Automated Payment Systems */}
            <div className="p-6 bg-white rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300">
              <div className="flex justify-center mb-4">
                <FaParking className="text-6xl text-orange-600" />{" "}
                {/* Parking Icon */}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 text-center">
                Automated Payment Systems
              </h3>
              <p className="mt-4 text-gray-600 text-center">
                Automate parking fee collection with various payment options,
                including monthly rent for dedicated spaces.
              </p>
            </div>

            {/* RFID Vehicle Registration */}
            <div className="p-6 bg-white rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300">
              <div className="flex justify-center mb-4">
                <FaIdCard className="text-6xl text-orange-600" />{" "}
                {/* RFID Icon */}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 text-center">
                RFID-based Vehicle Registration
              </h3>
              <p className="mt-4 text-gray-600 text-center">
                Easily register vehicles using RFID technology for smooth entry
                and exit tracking.
              </p>
            </div>

            {/* Parking Time & Space Management */}
            <div className="p-6 bg-white rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300">
              <div className="flex justify-center mb-4">
                <FaStopwatch className="text-6xl text-orange-600" />{" "}
                {/* Time Tracking Icon */}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 text-center">
                Parking Time & Space Management
              </h3>
              <p className="mt-4 text-gray-600 text-center">
                Track parking duration, assign monthly parking spaces, and
                manage parking availability.
              </p>
            </div>

            {/* RFID Access & Monthly Rent */}
            <div className="p-6 bg-white rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300">
              <div className="flex justify-center mb-4">
                <FaCar className="text-6xl text-orange-600" /> {/* Car Icon */}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 text-center">
                RFID Access & Monthly Rent
              </h3>
              <p className="mt-4 text-gray-600 text-center">
                Use RFID for seamless parking access and manage monthly rental
                payments for dedicated parking spaces.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParkingSystem;
