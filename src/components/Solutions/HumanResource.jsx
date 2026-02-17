import React from "react";
import { Link } from "react-router-dom";
import { FaCoins, FaUserPlus, FaClock, FaGift } from "react-icons/fa";
import { Hr } from "../../assets/images";

const HumanResource = () => {
  return (
    <div>
      <div className="flex pt-16 px-6 md:px-20 items-center justify-center min-h-screen overflow-hidden">
        <div className="flex flex-col mt-20 gap-12 md:flex-row items-center max-w-7xl">
          <div className="w-full md:w-1/2 lg:pr-20">
            <h2 className="text-4xl lg:text-5xl text-center md:text-left text-orange-600 font-bold leading-snug">
              Human Resource Information System (HR7)
            </h2>
            <h3 className="mt-6 md:mt-10 text-lg lg:text-xl text-center md:text-left text-gray-600 font-light tracking-wide leading-relaxed">
              From onboarding and employee retention to payroll management and
              time tracking, we provide complete, customized solutions tailored
              for businesses of every size.
            </h3>
            <div className="mt-10 flex justify-center md:justify-start bg-orange">
              <Link
                to="/contact-us"
                state={{
                  inquireType: "solution",
                  title: "Human Resource Information System (HR7)",
                }}
                className="w-full sm:w-auto px-8 py-3 rounded-lg font-semibold text-md bg-orange-600 hover:bg-orange-700 text-white transition-colors duration-300"
              >
                INQUIRE NOW
              </Link>
            </div>
          </div>
          <div className="w-full md:w-1/2 flex justify-center md:justify-end">
            <img
              src={Hr}
              alt="Human Resource"
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
      <div className="bg-gray-50 py-12 mb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              HR & Payroll Solutions
            </h2>
            <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500">
              Streamline employee management with powerful features.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
            {/* Payroll Management */}
            <div className="p-6 bg-white rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300">
              <div className="flex justify-center mb-4">
                <FaCoins className="text-6xl text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 text-center">
                Payroll Management
              </h3>
              <p className="mt-4 text-gray-600 text-center">
                Automate payroll processing, manage taxes, and ensure timely
                salary distribution.
              </p>
            </div>

            {/* Employee Onboarding */}
            <div className="p-6 bg-white rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300">
              <div className="flex justify-center mb-4">
                <FaUserPlus className="text-6xl text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 text-center">
                Employee Onboarding
              </h3>
              <p className="mt-4 text-gray-600 text-center">
                Streamline hiring, track applications, and onboard new employees
                with ease.
              </p>
            </div>

            {/* Attendance Tracking */}
            <div className="p-6 bg-white rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300">
              <div className="flex justify-center mb-4">
                <FaClock className="text-6xl text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 text-center">
                Attendance Tracking
              </h3>
              <p className="mt-4 text-gray-600 text-center">
                Monitor employee attendance, track working hours, and manage
                leaves.
              </p>
            </div>

            {/* Benefits Management */}
            <div className="p-6 bg-white rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300">
              <div className="flex justify-center mb-4">
                <FaGift className="text-6xl text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 text-center">
                Benefits Management
              </h3>
              <p className="mt-4 text-gray-600 text-center">
                Manage employee benefits, from health insurance to retirement
                plans.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HumanResource;
