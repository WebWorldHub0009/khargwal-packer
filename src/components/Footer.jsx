// src/components/Footer.jsx
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaEnvelope,
  FaPhoneAlt,
  FaHome,
  FaInfoCircle,
  FaImage,
  FaTruck,
  FaBoxOpen,
  FaWarehouse,
  FaDolly,
  FaMapMarkedAlt,
  FaProjectDiagram,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import VisitorCounter from "./VisitorCounter";
import Translator from "./Translator";
import bg from "../assets/images/home/kfoot1.jpg";
// import logo from "../assets/images/kargwal-logo.png"; 

const services = [
  { name: "Warehousing Service", icon: <FaWarehouse className="text-red-800 mr-2" />, link: "/services/warehousing" },
  { name: "Door to Door Service", icon: <FaHome className="text-red-800 mr-2" />, link: "/services/door-to-door" },
  { name: "Loading Services", icon: <FaDolly className="text-red-800 mr-2" />, link: "/services/loading" },
  { name: "Relocation Services", icon: <FaTruck className="text-red-800 mr-2" />, link: "/services/relocation" },
  { name: "Local Shifting Services", icon: <FaMapMarkedAlt className="text-red-800 mr-2" />, link: "/services/local-shifting" },
  { name: "Transportation Services", icon: <FaTruck className="text-red-800 mr-2" />, link: "/services/transportation" },
  { name: "Project Cargo Service", icon: <FaProjectDiagram className="text-red-800 mr-2" />, link: "/services/project-cargo" },
  { name: "Packaging Services", icon: <FaBoxOpen className="text-red-800 mr-2" />, link: "/services/packaging" },
];

export default function Footer() {
  return (
    <footer
      className="relative pt-24 pb-12 px-6 md:px-16 overflow-hidden font-body text-gray-800"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Glow Effect */}
      <div className="absolute -top-20 left-[-120px] w-[350px] h-[350px] bg-[#D4AF37]/20 blur-[160px] rounded-full z-0" />
      <div className="absolute -bottom-20 right-[-120px] w-[350px] h-[350px] bg-[#D4AF37]/20 blur-[160px] rounded-full z-0" />

      {/* Footer Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 text-md">
        
        {/* About */}
        <div className="flex flex-col space-y-3">
          <img src={""} alt="Kargwal Packers and Movers Logo" className="w-44 mb-6" />
          <h4 className="font-[Poppins] font-bold text-4xl text-red-800 mb-4">
            Kargwal Packers & Movers
          </h4>
          <p className="leading-relaxed text-md text-gray-800">
            Trusted relocation experts offering premium moving, packing,
            warehousing, and logistics services across India.
          </p>
          <p className="text-sm mt-2">UDYAM-TS-20-0021658</p>
          <p className="text-sm">GSTIN/UIN: 36BDFPV1391G1ZB</p>
          <p className="text-sm">Proprietor: Vishal Verma</p>

          {/* Socials */}
          <div className="mt-6 flex space-x-4">
            {[["https://www.instagram.com", FaInstagram], ["https://www.facebook.com", FaFacebookF], ["https://www.youtube.com", FaYoutube]].map(([url, Icon], i) => (
              <a key={i} href={url} target="_blank" rel="noopener noreferrer" className="text-red-800 hover:text-gray-800 transition">
                <Icon size={22} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-[Poppins] font-bold text-4xl mb-4 text-red-800">Quick Links</h4>
          <ul className="space-y-3">
            {[["Home", "/", <FaHome />], ["About Us", "/about", <FaInfoCircle />], ["Gallery", "/gallery", <FaImage />], ["Contact", "/contact", <FaPhoneAlt />]].map(([text, link, icon], i) => (
              <li key={i}>
                <Link to={link} className="flex items-center gap-3 hover:text-red-800 transition text-md">
                  {icon} {text}
                </Link>
              </li>
            ))}
          </ul>

          {/* Emails */}
          <h4 className="mt-8 font-[Poppins] font-bold text-4xl text-red-800">Emails</h4>
          <ul className="mt-3 space-y-3">
            {["Kargwalpackersnmovers@gmail.com", "Info@kargwalpackers.co.in"].map((email, i) => (
              <li key={i}>
                <a href={`mailto:${email}`} className="flex items-center space-x-2 hover:text-red-800 transition text-md">
                  <FaEnvelope className="text-red-800" /> <span>{email}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-[Poppins] font-bold text-4xl mb-4 text-red-800">Our Services</h4>
          <ul className="space-y-3">
            {services.map(({ name, icon, link }, i) => (
              <li key={i} className="flex items-center">
                {icon}
                <Link to={link} className="hover:text-red-800 transition text-md">
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-[Poppins] font-bold text-4xl mb-4 text-red-800">Contact Info</h4>
          <address className="not-italic leading-relaxed mb-4 text-md text-gray-800">
            House No. #23-147/1 Ground Floor, Bhoodevi Nagar, Tirumalagiri, Lal
            Bazar, Alwal, Secunderabad, Medchal Malkajgiri, Telangana 500015, India
          </address>

          {[["+91 99918 80038", "tel:+919991880038"], ["+91 89201 63369", "tel:+918920163369"], ["+91 83071 74259", "tel:+918307174259"]].map(([num, link], i) => (
            <p key={i} className="text-md mb-2">
              <FaPhoneAlt className="inline text-red-800 mr-2" />
              <a href={link}>{num}</a>
            </p>
          ))}

          <div className="mt-6 flex justify-start items-center">
            <Translator />
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-12 text-center text-sm text-gray-800 border-t border-gray-400 pt-6 space-y-3 relative z-10">
        <VisitorCounter />
        <p>© {new Date().getFullYear()} Kargwal Packers & Movers. All rights reserved.</p>
        <p>
          Designed by{" "}
          <a href="https://webworldhub.co.in" target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-red-800 transition">
            Web World Hub
          </a>
        </p>
      </div>
    </footer>
  );
}
