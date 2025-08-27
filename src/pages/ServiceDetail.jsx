import React from "react";
import { useParams } from "react-router-dom";
import serviceDetails from "../pages/serviceData";

// Icons
import { FaCheckCircle } from "react-icons/fa";
import SleekBadge from "../components/Sleekbadge";
import ServiceCarosual from "../components/ServiceCarosual"


const ServiceDetail = () => {
  const { slug } = useParams(); // dynamic route like /services/:slug
  const service = serviceDetails.find((s) => s.route.endsWith(slug));

  if (!service) {
    return (
      <div className="flex items-center justify-center h-screen text-xl font-semibold text-gray-600">
        Service not found 🚫
      </div>
    );
  }

  return (
    <> 
    <div className="w-full">
      {/* Hero Section */}
      <section
        className="relative w-full h-[70vh] flex items-end justify-start text-white overflow-hidden"
        style={{
          backgroundImage: `url(${service.imgSrc})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Content */}
        <div className="relative z-10 p-6 md:p-12 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-extrabold text-[#FFD700] drop-shadow-lg">
            {service.heading}
          </h1>
          <p className="mt-4 text-xl italic text-gray-200 drop-shadow-md">
            {service.quote}
          </p>
        </div>
      </section>

      {/* Description Section */}
      <section className="py-16 px-6 md:px-20 bg-gray-50">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div>
            <img
              src={service.imgSrc}
              alt={service.title}
              className="rounded-2xl shadow-2xl"
            />
          </div>

          {/* Content */}
          <div className="space-y-2">
            <h2 className="text-3xl md:text-5xl font-[poppins] font-bold text-red-800">
              {service.title}
            </h2>
            <p className="text-lg leading-relaxed text-gray-700 whitespace-pre-line">
              {service.description}
            </p>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-8 px-6 md:px-20 bg-white">
        <h3 className="text-3xl md:text-4xl font-extrabold text-center text-[#C62828] mb-12">
          Why Choose Us for {service.title}?
        </h3>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          {service.whyUs.map((point, idx) => (
            <div
              key={idx}
              className="flex items-start space-x-4 p-5 rounded-xl shadow-md bg-gray-50 hover:shadow-xl transition-all duration-300"
            >
              <FaCheckCircle className="text-3xl text-green-600 flex-shrink-0" />
              <p className="text-lg text-gray-800">{point}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
    <SleekBadge/>
    <ServiceCarosual/>
    </>
  );
};

export default ServiceDetail;
