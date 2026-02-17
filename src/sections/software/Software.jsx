import React from "react";
import { Link } from "react-router-dom";
import software from "./images/software.jpg";
import SoftwareServices from "./SoftwareServices";

const Software = () => {
  return (
    <div>
      <div className="max-container max-sm:mt-12 relative overflow-hidden bg-white">
        <div className="pt-16 pb-80 sm:pt-24 sm:pb-40 lg:pt-40 lg:pb-48">
          <div className="relative mx-auto max-w-7xl px-4 sm:static sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
              {/* Left Section */}
              <div className="sm:max-w-lg lg:w-1/2">
                <h1 className="font text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                  <span className="text-orange-600">Our Premium</span> Software
                  Services
                </h1>
                <p className="mt-4 text-xl text-gray-500">
                  We offer a wide range of{" "}
                  <span className="text-orange-600 font-semibold">
                    comprehensive software solutions
                  </span>{" "}
                  to streamline and optimize your business operations.
                </p>
                <ul className="mt-8 text-lg text-gray-700 list-disc ml-5 space-y-3">
                  <li>IT Consultation & Management</li>
                  <li>Customized Software Development</li>
                  <li>Human Resource Information System (HRIS)</li>
                  <li>Point of Sales (POS)</li>
                  <li>Accounting System</li>
                  <li>Android Mobile Software</li>
                  <li>Fleet Management System</li>
                  <li>Warehouse Management System (WMS)</li>
                  <li>Business Analytics & Forecasting (SAP)</li>
                  <li>SAP Deployment, Migration, and Enhancement</li>
                  <li>Website Design & Development</li>
                </ul>
                <div className="mt-10">
                  <Link
                    to="/contact-us"
                    className="inline-block rounded-md border border-transparent bg-orange-600 py-3 px-8 text-center font-medium text-white hover:bg-orange-700"
                  >
                    INQUIRE NOW
                  </Link>
                </div>
              </div>

              {/* Right Section - Single Image */}
              <div className="lg:w-1/2 lg:ml-8 mt-10 lg:mt-0">
                <div className="h-auto w-full overflow-hidden rounded-lg">
                  <img
                    src={software}
                    className="w-full h-full object-cover"
                    alt="Software Service"
                    style={{ maxHeight: "600px" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <SoftwareServices />
    </div>
  );
};

export default Software;
