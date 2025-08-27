import React from "react";
import { HiOutlinePhone } from "react-icons/hi";
import { AiOutlineMail } from "react-icons/ai";
import { BiMap } from "react-icons/bi";

const ContactPage = () => {
  return (
    <>
      <section className="w-full bg-gradient-to-b from-[#f5f2ef] via-[#e9dbd5] to-[#f3decc] font-sans py-1">
        {/* Hero */}
        <div className="w-full bg-[#B21B27] text-white text-center px-6 py-20 relative overflow-hidden">
        <h1 className="text-5xl md:text-6xl font-[Great_Vibes] mb-4 text-white drop-shadow-lg">
  Let’s Connect With Confidence
</h1>
<p className="text-lg md:text-xl max-w-3xl mx-auto text-white/90 leading-relaxed">
  Have a query about our relocation services, logistics, or a custom moving plan?  
  Our dedicated team is always ready to provide the right guidance and support.
</p>

          <div className="absolute w-64 h-64 bg-white opacity-20 rounded-full bottom-[-80px] right-[-80px] z-0"></div>
        </div>

        {/* Contact Box */}
        <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl mt-[-60px] z-10 relative flex flex-col md:flex-row overflow-hidden px-6 md:px-12 py-12 md:py-16">
          {/* Left Info */}
          <div className="bg-[#B21B27] text-white px-8 py-12 relative md:w-1/2 w-full rounded-2xl md:rounded-r-none">
            <h3 className="text-2xl font-bold mb-4">Contact Information</h3>
            <p className="text-white/90 text-base mb-6">
              We’re here to help and answer any question you might have.
            </p>

            <div className="flex items-start gap-4 text-base mb-4">
              <HiOutlinePhone className="mt-1 text-white text-2xl" />
              <div>
                +91 9991880038 <br /> +91 8920163369 <br /> +91 8307174259
              </div>
            </div>
            <div className="flex items-start gap-4 text-base mb-4">
              <AiOutlineMail className="mt-1 text-white text-2xl" />
              <div>
                Kargwalpackersnmovers@gmail.com <br /> Info@kargwalpackers.co.in
              </div>
            </div>
            <div className="flex items-start gap-4 text-base mb-4">
              <BiMap className="mt-1 text-white text-2xl" />
              <div>
                Plot No. 56, Ground Floor, Kahna Jiguda Dairy Farm Road,
                Trimulgherry, Secunderabad, Hyderabad, Telangana 500015
              </div>
            </div>

            <p className="text-white/80 text-sm mt-4">
              GSTIN/UIN: 36BDFPV1391G1ZB <br />
              UDYAM: UDYAM-TS-20-0021658
            </p>

            <div className="absolute w-80 h-80 bg-white opacity-20 rounded-full bottom-[-100px] right-[-100px] z-0"></div>
          </div>

          {/* Right Form */}
          <div className="px-8 py-12 md:w-1/2 w-full">
            <form
              className="w-full"
              action="https://formsubmit.co/Kargwalpackersnmovers@gmail.com"
              method="POST"
            >
              {/* Disable captcha & redirect optional */}
              <input type="hidden" name="_captcha" value="false" />
              <input
                type="hidden"
                name="_next"
                value="https://kargwalpackers.co.in/thank-you"
              />

              <div className="flex flex-col md:flex-row gap-8 mb-8">
                <div className="flex-1">
                  <label className="block text-lg text-gray-700 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="John Doe"
                    className="w-full border-b-2 border-gray-300 focus:border-[#B21B27] outline-none py-3 text-base"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-lg text-gray-700 mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    className="w-full border-b-2 border-gray-300 focus:border-[#B21B27] outline-none py-3 text-base"
                  />
                </div>
              </div>

              <div className="mb-8">
                <label className="block text-lg text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full border-b-2 border-gray-300 focus:border-[#B21B27] outline-none py-3 text-base"
                />
              </div>

              <div className="mb-8">
                <label className="block text-lg text-gray-700 mb-2">
                  Select Service
                </label>
                <select
                  name="service"
                  required
                  className="w-full border-b-2 border-gray-300 focus:border-[#B21B27] outline-none py-3 text-base"
                >
                  <option value="">-- Select Service --</option>
                  <option value="Warehousing Service">Warehousing Service</option>
                  <option value="Door to Door Service">Door to Door Service</option>
                  <option value="Loading Services">Loading Services</option>
                  <option value="Relocation Services">Relocation Services</option>
                  <option value="Local Shifting Services">Local Shifting Services</option>
                  <option value="Transportation Services">Transportation Services</option>
                  <option value="Project Cargo Service">Project Cargo Service</option>
                  <option value="Packaging Services">Packaging Services</option>
                </select>
              </div>

              <div className="mb-8">
                <label className="block text-lg text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  rows="5"
                  name="message"
                  required
                  placeholder="Write your message here"
                  className="w-full border-b-2 border-gray-300 focus:border-[#B21B27] outline-none py-3 text-base resize-none"
                ></textarea>
              </div>

              <div>
                <button
                  type="submit"
                  className="bg-[#B21B27] text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-[#98131f] transition duration-300"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
