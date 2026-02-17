// src/sections/Hero.jsx

import { arrowRight } from "../assets/icons"; // Assuming you have this icon
import { heroPic } from "../assets/images";
import { statistics } from "../constants";
const Button = ({ label, iconURL }) => (
  <a
    href="https://itshop.ph/"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center justify-center gap-3 bg-orange-500 text-white font-bold py-4 px-8 rounded-lg hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-orange-500/30"
  >
    {label}
    {iconURL && (
      <img
        src={iconURL}
        alt="arrow icon"
        className="ml-2 rounded-full w-5 h-5"
      />
    )}
  </a>
);

const Hero = () => {
  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex items-center"
    >
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 flex flex-col lg:flex-row items-center gap-10">
        <div className="lg:w-1/2 text-center lg:text-left">
          <h1 className="font-bold text-4xl lg:text-8xl text-white leading-tight">
            <span className="text-orange-500">Ichthus</span>
            <br />
            Technology
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-xl mx-auto lg:mx-0">
            Your trusted partner for innovative hardware and software solutions,
            engineered for excellence and growth.
          </p>

          <div className="mt-10">
            <Button label="Explore Our Shop" iconURL={arrowRight} />
          </div>

          <div className="flex justify-center lg:justify-start flex-wrap w-full mt-16 md:mt-20 gap-10 sm:gap-16">
            {statistics.map((stat) => (
              <div key={stat.label}>
                <p className="text-4xl font-bold text-white">{stat.value}</p>
                <p className="leading-7 text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
        <img
          src={heroPic}
          width={610}
          height={502}
          className="object-contain relative z-10"
        />
      </div>
    </section>
  );
};

export default Hero;
