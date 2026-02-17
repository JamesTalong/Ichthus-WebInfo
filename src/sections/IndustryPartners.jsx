import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {
  acer,
  amd,
  asus,
  dell,
  gigabyte,
  hikvision,
  hp,
  intel,
  lenovo,
  msi,
  panasonic,
  seagate,
  wd,
} from "../assets/images"; // Make sure these paths point to the correct image files

const IndustryPartners = () => {
  // Settings for react-slick slider
  const settings = {
    infinite: true,
    slidesToShow: 4, // Adjust number of logos displayed at a time
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000, // Set the speed for auto-rotation
    pauseOnHover: true, // Pause carousel on hover
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  const logos = [
    { src: acer, alt: "Acer" },
    { src: amd, alt: "AMD" },
    { src: asus, alt: "Asus" },
    { src: dell, alt: "Dell" },
    { src: gigabyte, alt: "Gigabyte" },
    { src: hikvision, alt: "Hikvision" },
    { src: hp, alt: "HP" },
    { src: intel, alt: "Intel" },
    { src: lenovo, alt: "Lenovo" },
    { src: msi, alt: "MSI" },
    { src: panasonic, alt: "Panasonic" },
    { src: seagate, alt: "Seagate" },
    { src: wd, alt: "WD" },
  ];

  return (
    <section className=" text-bg py-8">
      <h3 className="font-palanquin text-center text-4xl font-bold">
        Industry Partners
      </h3>
      <p className="m-auto mt-4 max-w-lg  text-center info-text">
        "Trusted Partners Across Global Industries"
      </p>

      <div className="py-10">
        <Slider {...settings}>
          {logos.map((logo, index) => (
            <div key={index}>
              <img className="mx-4 inline h-24" src={logo.src} alt={logo.alt} />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default IndustryPartners;
