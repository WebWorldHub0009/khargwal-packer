import img1 from "../assets/images/service/packing.jpg";
import img2 from "../assets/images/service/moving.jpg";
import img3 from "../assets/images/service/car.jpg";
import img4 from "../assets/images/service/shifting.jpg";
import img5 from "../assets/images/service/relocation.jpg";
import img7 from "../assets/images/service/ware.jpg";
import img8 from "../assets/images/service/shi.jpg";
import img9 from "../assets/images/service/local.jpg";

const serviceData = [
  {
    route: "/services/packaging",
    title: "Packaging Services",
    imgSrc: img1,
    heading: "Premium & Safe Packaging Solutions",
    quote: "“Every item deserves the care of a masterpiece.”",
    description: `
      At Khagwal Packers & Movers, packaging is not just about wrapping boxes — 
      it’s about safeguarding memories, assets, and trust. 
      We use premium-grade corrugated boxes, bubble wraps, wooden crates, and custom solutions 
      to ensure your goods remain damage-free during transit. 
      Our expert team carefully packs fragile, bulky, and valuable items with precision and care. 
      Every package undergoes strict quality checks before being sealed. 
      We provide specialized solutions for electronics, antiques, and glassware. 
      With our eco-friendly materials, your move is safe for the planet too. 
      Packaging with us means you experience true peace of mind.
    `,
    whyUs: [
      "Use of premium quality packing material",
      "Customized packaging for fragile and valuable items",
      "Eco-friendly & sustainable solutions",
      "Trained professionals ensuring zero damage",
    ],
  },
  {
    route: "/services/project-cargo",
    title: "Project Cargo Service",
    imgSrc: img2,
    heading: "Efficient & Reliable Project Cargo Handling",
    quote: "“Big or small, we move it all with precision.”",
    description: `
      From heavy machinery to industrial equipment, 
      our Project Cargo Service ensures seamless logistics for complex and large-scale shipments. 
      With years of experience in handling oversized cargo, 
      we provide a smooth and timely process backed by modern equipment and expert supervision. 
      Our team manages every aspect of documentation, permits, and compliance. 
      We design customized logistics strategies for every unique project. 
      Safety is our top priority, backed by global standards. 
      With us, even the most challenging cargo feels effortless.
    `,
    whyUs: [
      "Specialized vehicles & equipment for heavy cargo",
      "Route planning & logistics expertise",
      "Dedicated project managers",
      "End-to-end cargo safety assurance",
    ],
  },
  {
    route: "/services/transportation",
    title: "Transportation Services",
    imgSrc: img3,
    heading: "Fast & Reliable Transportation Services",
    quote: "“Your belongings, our responsibility — safe & on time.”",
    description: `
      We provide safe and secure transportation services for households, offices, 
      vehicles, and industrial goods. With a modern fleet of trucks, 
      GPS-enabled tracking, and trained drivers, 
      we ensure your goods reach their destination quickly and without hassle. 
      Every vehicle is regularly maintained for reliability. 
      We provide flexible transportation solutions for all needs. 
      Insurance-backed services give you extra peace of mind. 
      With nationwide coverage, no destination is too far for us.
    `,
    whyUs: [
      "Wide network across India",
      "GPS-tracked vehicles",
      "Punctual & secure deliveries",
      "Trained & experienced drivers",
    ],
  },
  {
    route: "/services/local-shifting",
    title: "Local Shifting Services",
    imgSrc: img4,
    heading: "Quick & Hassle-Free Local Shifting",
    quote: "“Making every move feel like home.”",
    description: `
      Moving within the city has never been easier. 
      Our Local Shifting Services are designed to offer quick, stress-free relocations. 
      Whether it’s moving apartments, shifting offices, or relocating furniture, 
      our trained team ensures a smooth transition in minimum time. 
      We handle everything from packing to setup at your new location. 
      Affordable plans make local moves stress-free for everyone. 
      Our dedicated coordinators ensure zero delays. 
      Choose us to enjoy a new start without any hassle.
    `,
    whyUs: [
      "Affordable & efficient solutions",
      "Quick turnaround within city limits",
      "Skilled manpower for handling fragile goods",
      "Hassle-free loading & unloading",
    ],
  },
  {
    route: "/services/relocation",
    title: "Relocation Services",
    imgSrc: img5,
    heading: "Seamless Relocation, Anywhere Anytime",
    quote: "“Turning relocations into joyful journeys.”",
    description: `
      Be it international, domestic, commercial, or office relocation, 
      we provide tailored solutions that ensure peace of mind. 
      From packing to delivery, our relocation experts take care of every step 
      so you can focus on what matters most. 
      We create customized relocation plans suited to your timeline. 
      Our network extends globally for international moves. 
      Expert handling ensures even delicate items are protected. 
      Relocation with us is not just service, it’s a promise of trust.
    `,
    whyUs: [
      "Domestic & international relocation expertise",
      "End-to-end management (packing, moving, unpacking)",
      "Insurance coverage for added security",
      "Trusted by families & corporates nationwide",
    ],
  },
  {
    route: "/services/loading",
    title: "Loading Services",
    imgSrc: img9,
    heading: "Professional Loading & Unloading Services",
    quote: "“Handled with care, delivered with trust.”",
    description: `
      Improper loading & unloading can cause major damage to goods. 
      That’s why we employ trained experts who use the right tools, 
      techniques, and equipment to ensure zero risk during the process. 
      Every item is treated as valuable, no matter how big or small. 
      We use advanced lifting gear for heavy objects. 
      Safety belts and trolleys ensure smooth handling. 
      Our staff undergo continuous training to improve techniques. 
      With us, loading is safe, smart, and stress-free.
    `,
    whyUs: [
      "Expert manpower trained in heavy lifting",
      "Use of trolleys, belts, and equipment",
      "Zero-damage guarantee",
      "Careful handling of fragile goods",
    ],
  },
  {
    route: "/services/door-to-door",
    title: "Door-to-Door Service",
    imgSrc: img7,
    heading: "End-to-End Door-to-Door Service",
    quote: "“From your doorstep to your new destination.”",
    description: `
      Our Door-to-Door Service is the ultimate hassle-free moving solution. 
      From packing at your current home to unpacking at your new location, 
      we handle everything — so you don’t lift a finger. 
      It’s convenience, reliability, and peace of mind in one complete package. 
      We assign a personal move manager for every project. 
      Timelines are strictly followed to avoid any delays. 
      Full insurance coverage is available for added safety. 
      With us, moving feels effortless from start to finish.
    `,
    whyUs: [
      "Single point of contact",
      "Complete packing, moving & unpacking",
      "Timely pickup & delivery",
      "Ideal for busy professionals & families",
    ],
  },
  {
    route: "/services/warehousing",
    title: "Warehousing Service",
    imgSrc: img7,
    heading: "Secure & Spacious Warehousing Solutions",
    quote: "“Safe storage, anytime you need it.”",
    description: `
      Our Warehousing Services provide secure, climate-controlled, 
      and spacious storage facilities for your goods. 
      Whether you need short-term storage during relocation 
      or long-term solutions for business inventory, 
      we ensure maximum safety and convenience. 
      Each unit is regularly sanitized and pest-controlled. 
      Inventory management systems keep goods organized. 
      Flexible contracts make storage easy for individuals and businesses. 
      Our warehousing solutions combine security with accessibility.
    `,
    whyUs: [
      "24/7 security & CCTV surveillance",
      "Climate-controlled storage options",
      "Flexible short & long-term plans",
      "Easy access & inventory management",
    ],
  },
];

export default serviceData;
