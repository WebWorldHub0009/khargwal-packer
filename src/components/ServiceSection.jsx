import React from "react";
import {
  FaBox,
  FaTruckMoving,
  FaMotorcycle,
  FaExchangeAlt,
  FaHome,
  FaDoorOpen,
} from "react-icons/fa";
import { Link } from "react-router-dom";

import img1 from "../assets/images/service/packing.jpg";
import img2 from "../assets/images/service/moving.jpg";
import img3 from "../assets/images/service/car.jpg";
import img4 from "../assets/images/service/shifting.jpg";
import img5 from "../assets/images/service/relocation.jpg";
import img7 from "../assets/images/service/ware.jpg";
import img8 from "../assets/images/service/shi.jpg";
import img9 from "../assets/images/service/local.jpg";
import bg from "../assets/images/service/bg.jpg";

const services = [
  {
    icon: <FaBox className="text-4xl text-[#C62828]" />,
    title: "Packaging Services",
    description:
      "We provide strong and safe packing solutions including corrugated box packing and custom packaging.",
    imgSrc: img1,
    route: "/services/packaging",
  },
  {
    icon: <FaTruckMoving className="text-4xl text-[#C62828]" />,
    title: "Project Cargo Service",
    description:
      "Efficient logistic cargo handling for all industries with reliable transport solutions.",
    imgSrc: img2,
    route: "/services/project-cargo",
  },
  {
    icon: <FaMotorcycle className="text-4xl text-[#C62828]" />,
    title: "Transportation Services",
    description:
      "From household items to vehicles, we transport safely with care and speed.",
    imgSrc: img3,
    route: "/services/transportation",
  },
  {
    icon: <FaExchangeAlt className="text-4xl text-[#C62828]" />,
    title: "Local Shifting Services",
    description:
      "Quick and stress-free shifting service within your city or local area.",
    imgSrc: img4,
    route: "/services/local-shifting",
  },
  {
    icon: <FaHome className="text-4xl text-[#C62828]" />,
    title: "Relocation Services",
    description:
      "International, domestic, office, and commercial relocation tailored to you.",
    imgSrc: img5,
    route: "/services/relocation",
  },
  {
    icon: <FaHome className="text-4xl text-[#C62828]" />,
    title: "Loading Services",
    description:
      "Expert loading & unloading services ensuring zero damage to your goods.",
    imgSrc: img8,
    route: "/services/loading",
  },
  {
    icon: <FaDoorOpen className="text-4xl text-[#C62828]" />,
    title: "Door to Door Service",
    description:
      "Hassle-free shifting with complete door-to-door pickup and delivery.",
    imgSrc: img9,
    route: "/services/door-to-door",
  },
  {
    icon: <FaHome className="text-4xl text-[#C62828]" />,
    title: "Warehousing Service",
    description:
      "Secure warehousing and storage services for your goods across locations.",
    imgSrc: img7,
    route: "/services/warehousing",
  },
];

export default function Service() {
  return (
    <section
      className="relative py-10 text-center text-white bg-fixed bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bg})` }}
    >
      {/* Content */}
      <div className="relative z-10 px-4 max-w-6xl mx-auto">
        <h2 className="uppercase tracking-wider text-sm font-semibold text-[#C62828]">
          Premium Moving with Heart
        </h2>
        <h3 className="text-3xl sm:text-5xl font-[poppins] font-bold text-[#D4AF37] mt-3">
          Kargwal Packers & Movers
        </h3>
        <p className="text-gray-800 max-w-3xl mx-auto mt-4 mb-10 text-sm sm:text-base">
          Experience stress-free moving with Kargwal Packers & Movers. From
          expert packing to safe delivery, we ensure reliability and care every
          step of the way.
        </p>

        {/* Service Cards */}
        <div className="flex flex-wrap justify-center gap-6">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-white text-black shadow-md rounded-xl p-4 w-80 flex flex-col items-center hover:shadow-2xl hover:-translate-y-2 hover:border-[#D4AF37] transition-all duration-300"
            >
              <img
                src={service.imgSrc}
                alt={service.title}
                className="w-full h-44 object-cover rounded-lg mb-4"
              />
              {service.icon}
              <h4 className="text-lg font-bold font-[poppins] text-[#1B2A41] mt-1 uppercase">
                {service.title}
              </h4>
              <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                {service.description}
              </p>
              <Link
                to={service.route}
                className="mt-4 inline-block px-4 py-2 rounded-lg bg-[#C62828] text-white text-sm font-semibold hover:bg-[#D4AF37] hover:text-black transition"
              >
                Learn More
              </Link>
            </div>
          ))}
        </div>

        {/* CTA */}
        <p className="mt-10 text-gray-800 text-sm sm:text-base">
          Ready to shift smoothly with zero stress?{" "}
          <Link
            to="/contact"
            className="text-[#D4AF37] cursor-pointer underline hover:text-[#C62828] transition"
          >
            Book Your Move Now
          </Link>
        </p>
      </div>
    </section>
  );
}
