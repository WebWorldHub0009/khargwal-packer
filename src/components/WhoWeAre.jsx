import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus, FaMinus } from "react-icons/fa";

// Replace with actual Kargwal images
import img1 from "../assets/images/home/w1.jpg";
import img2 from "../assets/images/home/w2.jpg";
import img3 from "../assets/images/home/w3.jpg";
import img4 from "../assets/images//home/w4.jpg";

const faqs = [
  {
    question: "Why choose Kargwal Packers & Movers?",
    answer:
      "We bring trust, care, and professionalism to every move — ensuring a smooth relocation whether local or across India.",
  },
  {
    question: "Do you provide door-to-door shifting?",
    answer:
      "Yes! Our team ensures complete door-to-door relocation service, handling packing, transport, and delivery with utmost care.",
  },
  {
    question: "Are my belongings safe with you?",
    answer:
      "Absolutely. We use premium packing materials, skilled staff, and GPS-enabled transport to guarantee safety and reliability.",
  },
  {
    question: "Do you handle office and industrial moves?",
    answer:
      "Yes, from household relocations to large-scale corporate or industrial moves, we deliver with precision and professionalism.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We serve **all major cities across India** with a vast network of branches and trusted partners.",
  },
  {
    question: "How can I book your service?",
    answer:
      "Booking is easy — just call us or fill out our contact form, and our team will assist you instantly.",
  },
];

const WhoWeAre = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#FAFAFA] py-16 px-4 md:px-10 lg:px-20 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-[#8B0000]/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-[#D4AF37]/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-10 items-start md:items-stretch relative z-10">
        {/* Left Side: Animated 2x2 Image Grid */}
        <div className="w-full md:w-1/2 grid grid-cols-2 gap-4 flex-1">
          {[img1, img2, img3, img4].map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: idx * 0.2,
                duration: 0.6,
                ease: "easeOut",
              }}
              whileHover={{
                scale: 1.05,
                rotate: idx % 2 === 0 ? -2 : 2,
                boxShadow: "0px 15px 25px rgba(0, 0, 0, 0.15)",
              }}
              className="rounded-xl overflow-hidden shadow-md aspect-square bg-white cursor-pointer relative"
            >
              <img
                src={src}
                alt={`grid-${idx}`}
                className="w-full h-full object-cover transition-transform duration-300"
              />
              {/* Golden Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 hover:opacity-100 transition duration-500 flex items-end justify-center text-white font-semibold text-sm tracking-wide">
                Kargwal Packers
              </div>
            </motion.div>
          ))}
        </div>

        {/* Right Side: FAQ */}
        <div className="w-full md:w-1/2 flex-1 space-y-6">
          <span className="bg-[#8B0000] text-white text-sm font-semibold px-4 py-1 rounded-full inline-block shadow-md">
            Who We Are
          </span>

          <h2 className="text-3xl font- sm:text-4xl font-bold leading-snug">
            <span className="text-[#8B0000]">Trusted Movers</span> <br />
            Giving Relocation a{" "}
            <span className="text-[#D4AF37]">Premium Touch</span>
          </h2>

          <div className="space-y-3">
            {faqs.map((item, index) => (
              <div
                key={index}
                className="bg-white border border-[#F3F4F6] rounded-lg shadow-sm overflow-hidden"
              >
                <button
                  className="cursor-pointer w-full flex items-center justify-between p-4 text-left text-[#121212] font-medium hover:bg-[#F9F9F9] transition"
                  onClick={() => toggleAccordion(index)}
                >
                  {item.question}
                  {openIndex === index ? (
                    <FaMinus className="text-[#8B0000]" />
                  ) : (
                    <FaPlus className="text-[#D4AF37]" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-4 pb-4 text-gray-700 text-sm sm:text-base overflow-hidden"
                    >
                      {item.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
