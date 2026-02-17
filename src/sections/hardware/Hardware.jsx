import React from "react";
import { Link } from "react-router-dom";
import image1 from "./images/image2.jpg";
import HardwareServices from "./HardwareServices";

const Hardware = () => {
  return (
    <div>
      <div className="max-container max-sm:mt-12 relative overflow-hidden bg-white">
        <div className="pt-16 pb-20 sm:pt-24 sm:pb-40 lg:pt-40 lg:pb-28">
          <div className="relative mx-auto max-w-7xl px-4 sm:static sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              {/* Left Section */}
              <div className="sm:max-w-lg lg:w-1/2">
                <h1 className="font text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl pt-10">
                  <span className="text-orange-600">Our Premium</span> Hardware
                  Services
                </h1>
                <p className="mt-4 text-xl text-gray-500">
                  We offer a wide range of{" "}
                  <span className="text-orange-600 font-semibold">
                    comprehensive hardware solutions
                  </span>{" "}
                  to ensure your business operates efficiently and securely.
                </p>
                <ul className="mt-8 text-lg text-gray-700 list-disc ml-5 space-y-3">
                  <li>
                    Hardware Provisioning, Installation, Troubleshooting, and
                    Maintenance
                  </li>
                  <li>IT Managed Services</li>
                  <li>Networking Solutions</li>
                  <li>Biometrics & Door Access Control</li>
                  <li>Mounting & Setup of Projects and Screen Walls</li>
                  <li>PABX/Intercom System</li>
                  <li>CCTV Cameras Installation</li>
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

              {/* Right Section - Centered Image */}
              <div className="lg:w-1/2 lg:ml-8 mt-10 lg:mt-0 flex justify-center items-center">
                {/* Show image only on large screens */}
                <div className="hidden lg:block h-auto w-full overflow-hidden rounded-lg">
                  <img
                    src={image1}
                    className="w-full h-full object-cover rounded-md shadow-lg"
                    alt="Hardware Service"
                    style={{ maxHeight: "600px" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <HardwareServices />
    </div>
  );
};

export default Hardware;
