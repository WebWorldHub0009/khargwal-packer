import React from "react";
import Marquee from "react-fast-marquee";
import { Link } from "react-router-dom";
import {
  FaBox,
  FaTruckMoving,
  FaMotorcycle,
  FaExchangeAlt,
  FaHome,
  FaDoorOpen,
} from "react-icons/fa";

import img1 from "../assets/images/service/packing.jpg";
import img2 from "../assets/images/service/moving.jpg";
import img3 from "../assets/images/service/car.jpg";
import img4 from "../assets/images/service/shifting.jpg";
import img5 from "../assets/images/service/relocation.jpg";
import img7 from "../assets/images/service/ware.jpg";
import img8 from "../assets/images/service/shi.jpg";
import img9 from "../assets/images/service/local.jpg";


// Service Data
const services = [
  {
    icon: <FaBox className="text-3xl text-[#C62828]" />,
    title: "Packaging Services",
    description:
      "We provide strong and safe packing solutions including corrugated box packing and custom packaging.",
    imgSrc: img1,
    route: "/services/packaging",
  },
  {
    icon: <FaTruckMoving className="text-3xl text-[#C62828]" />,
    title: "Project Cargo Service",
    description:
      "Efficient logistic cargo handling for all industries with reliable transport solutions.",
    imgSrc: img2,
    route: "/services/project-cargo",
  },
  {
    icon: <FaMotorcycle className="text-3xl text-[#C62828]" />,
    title: "Transportation Services",
    description:
      "From household items to vehicles, we transport safely with care and speed.",
    imgSrc: img3,
    route: "/services/transportation",
  },
  {
    icon: <FaExchangeAlt className="text-3xl text-[#C62828]" />,
    title: "Local Shifting Services",
    description:
      "Quick and stress-free shifting service within your city or local area.",
    imgSrc: img4,
    route: "/services/local-shifting",
  },
  {
    icon: <FaHome className="text-3xl text-[#C62828]" />,
    title: "Relocation Services",
    description:
      "International, domestic, office, and commercial relocation tailored to you.",
    imgSrc: img5,
    route: "/services/relocation",
  },
  {
    icon: <FaHome className="text-3xl text-[#C62828]" />,
    title: "Loading Services",
    description:
      "Expert loading & unloading services ensuring zero damage to your goods.",
    imgSrc: img8,
    route: "/services/loading",
  },
  {
    icon: <FaDoorOpen className="text-3xl text-[#C62828]" />,
    title: "Door to Door Service",
    description:
      "Hassle-free shifting with complete door-to-door pickup and delivery.",
    imgSrc: img9,
    route: "/services/door-to-door",
  },
  {
    icon: <FaHome className="text-3xl text-[#C62828]" />,
    title: "Warehousing Service",
    description:
      "Secure warehousing and storage services for your goods across locations.",
    imgSrc: img7,
    route: "/services/warehousing",
  },
];

export default function ServiceCarousel() {
  return (
    <section
      className="relative py-12 bg-gray-100 text-center text-white bg-fixed bg-cover bg-center"
      
    >
      {/* Content Wrapper */}
      <div className="relative z-10 px-4 max-w-7xl mx-auto">
        <h2 className="uppercase tracking-wider text-sm font-semibold text-red-600">
          Fetch Services Easily.
        </h2>
        <h3 className="text-3xl sm:text-5xl font-[poppins] font-bold text-[#FFD700] mt-3 mb-8">
          Kargwal Packers & Movers
        </h3>

        {/* Marquee Auto Scroll */}
        <Marquee pauseOnHover={true} gradient={false} speed={50}>
          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-white text-black shadow-md rounded-xl p-5 flex flex-col items-center w-80 h-[420px] mx-3 hover:shadow-2xl hover:-translate-y-2 hover:border-[#FFD700] transition-all duration-300"
            >
              <img
                src={service.imgSrc}
                alt={service.title}
                className="w-full h-44 object-cover rounded-lg mb-4"
              />
              {service.icon}
              <h4 className="text-lg font-bold font-[poppins] text-[#1B2A41] mt-2 uppercase">
                {service.title}
              </h4>
              <p className="text-sm text-gray-600 mt-2 line-clamp-3">
                {service.description}
              </p>
              <Link
                to={service.route}
                className="mt-auto inline-block px-4 py-2 rounded-lg bg-[#C62828] text-white text-sm font-semibold hover:bg-[#FFD700] hover:text-black transition"
              >
                Learn More
              </Link>
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
