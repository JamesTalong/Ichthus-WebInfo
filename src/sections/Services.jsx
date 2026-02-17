import hardware from "../assets/images/IchthusImages/hardware.mp4";
import software from "../assets/images/IchthusImages/software.mp4";
import { Link } from "react-router-dom"; // Import Link

const Services = () => {
  return (
    <section id="services" className="max-container max-sm:mt-12">
      <div className="flex flex-col justify-start gap-5">
        <h2 className="text-4xl font-palanquin font-bold">
          Our <span className="text-orange-600">Services</span>
        </h2>
        <p className="lg:max-w-lg mt-2 font-montserrat text-slate-gray">
          At Ichthus Technology, we offer hardware installation,
          troubleshooting, and maintenance, along with custom software solutions
          to boost your company's performance.
        </p>
      </div>

      <div className="mt-16 flex flex-col lg:flex-row gap-8">
        {/* Hardware Card */}
        <div className="flex flex-col lg:flex-row bg-base-100 shadow-xl rounded-lg overflow-hidden">
          <video
            className="w-full lg:w-1/2 h-64 object-cover"
            src={hardware}
            alt="Hardware"
            autoPlay
            loop
            muted
          />
          <div className="p-6 flex flex-col justify-between">
            <h3 className="text-2xl font-bold text-gray-800">
              Hardware Services
            </h3>
            <p className="mt-2 text-gray-600">
              We provide hardware installation, maintenance, and support.
            </p>
            <Link
              to="/hardware"
              className="mt-4 px-6 py-3 bg-gradient-to-br from-orange-400 to-orange-600 text-white font-semibold rounded-lg shadow-md hover:bg-coral-dark transition duration-300 text-center"
            >
              Hardware
            </Link>
          </div>
        </div>

        {/* Software Card */}
        <div className="flex flex-col lg:flex-row bg-base-100 shadow-xl rounded-lg overflow-hidden">
          <video
            className="w-full lg:w-1/2 h-64 object-cover"
            src={software}
            alt="software"
            autoPlay
            loop
            muted
          />
          <div className="p-6 flex flex-col justify-between">
            <h3 className="text-2xl font-bold text-gray-800">
              Software Solutions
            </h3>
            <p className="mt-2 text-gray-600">
              Custom software development and tailored solutions for your
              business.
            </p>
            <Link
              to="/software"
              className="mt-4 px-6 py-3 bg-gradient-to-br from-orange-400 to-orange-600 text-white font-semibold rounded-lg shadow-md hover:bg-coral-dark transition duration-300 text-center"
            >
              Software
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
