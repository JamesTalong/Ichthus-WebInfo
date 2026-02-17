import React from "react";
import { Link } from "react-router-dom";
import {
  FaCashRegister,
  FaReceipt,
  FaBarcode,
  FaChartBar,
} from "react-icons/fa"; // POS-related icons
import { Pos } from "../../assets/images";

const PointOfSales = () => {
  return (
    <div>
      <div>
        <div className="flex pt-16 px-6 md:px-20 items-center justify-center min-h-screen overflow-hidden">
          <div className="flex flex-col mt-20 gap-12 md:flex-row items-center max-w-7xl">
            <div className="w-full md:w-1/2 lg:pr-20">
              <h2 className="text-4xl lg:text-5xl text-center md:text-left text-orange-600 font-bold leading-snug">
                Point of Sales (POS) System
              </h2>
              <h3 className="mt-6 md:mt-10 text-lg lg:text-xl text-center md:text-left text-gray-600 font-light tracking-wide leading-relaxed">
                Efficient, reliable, and user-friendly POS solutions for your
                business. Manage sales, inventory, and customer transactions
                seamlessly.
              </h3>
              <div className="mt-10 flex justify-center md:justify-start bg-orange">
                <Link
                  to="/contact-us"
                  state={{
                    inquireType: "solution",
                    title: "Point of Sales (POS) System",
                  }}
                  className="w-full sm:w-auto px-8 py-3 rounded-lg font-semibold text-md bg-orange-600 hover:bg-orange-700 text-white transition-colors duration-300"
                >
                  INQUIRE NOW
                </Link>
              </div>
            </div>
            <div className="w-full md:w-1/2 flex justify-center md:justify-end">
              <img
                src={Pos}
                alt="Point of Sales"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
        <div className="bg-gray-50 py-12 mb-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                POS Features
              </h2>
              <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500">
                Powerful tools to streamline your sales and inventory processes.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
              {/* Sales Processing */}
              <div className="p-6 bg-white rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300">
                <div className="flex justify-center mb-4">
                  <FaCashRegister className="text-6xl text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 text-center">
                  Sales Processing
                </h3>
                <p className="mt-4 text-gray-600 text-center">
                  Process transactions quickly and efficiently, improving
                  customer service.
                </p>
              </div>

              {/* Inventory Management */}
              <div className="p-6 bg-white rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300">
                <div className="flex justify-center mb-4">
                  <FaBarcode className="text-6xl text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 text-center">
                  Inventory Management
                </h3>
                <p className="mt-4 text-gray-600 text-center">
                  Track inventory levels in real-time, helping you stay on top
                  of stock.
                </p>
              </div>

              {/* Receipt Generation */}
              <div className="p-6 bg-white rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300">
                <div className="flex justify-center mb-4">
                  <FaReceipt className="text-6xl text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 text-center">
                  Receipt Generation
                </h3>
                <p className="mt-4 text-gray-600 text-center">
                  Generate and print receipts for every sale, improving
                  record-keeping.
                </p>
              </div>

              {/* Sales Analytics */}
              <div className="p-6 bg-white rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300">
                <div className="flex justify-center mb-4">
                  <FaChartBar className="text-6xl text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 text-center">
                  Sales Analytics
                </h3>
                <p className="mt-4 text-gray-600 text-center">
                  Analyze sales data to make informed business decisions and
                  improve profits.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PointOfSales;
