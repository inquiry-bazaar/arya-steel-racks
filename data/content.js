import { catalogue } from "./products";

export const company = {
  name: "Arya Display Rack",
  tagline: "Manufacturer of Supermarket Display Racks & Shopping Trolleys",
  established: 2011,
  nature: "Manufacturer, Factory / Wholesale",
  ceo: "Sandeep Kumar",
  address: "Arya Insulation Ground Floor Plot AT Kh No-13. 18/1 And 8 G Near Cocacola Factory Najafgarh South West Delhi-110043",
  phone: "+918587901795",
  phoneHref: "+918587901795",
  email: "aryaindustry36@gmail.com",
  gst: "07BTWPM5031P1ZV",
  website: "https://www.aryadisplayrack.com/",
  employees: "11 to 25 people",
  rating: "4.5/5 from 72 users",
  about:
    "Established in 2011, Arya Display Rack is a manufacturer of supermarket display racks, shopping trolleys and retail display fixtures. Our racks are made from high-quality raw material and are appreciated for sturdy construction, perfect finish and durability, with customization available to suit your store.",
  goal: "Our display systems are imaginatively designed for maximum product exposure. The goal is good product merchandising.",
  machines: [
    "CRC Turret Punch Press",
    "NC Press Brakes",
    "Tank Phosphating & Powder Coating Plant",
    "Complete Welding Shop",
    "Postforming & PVC Edging Machines",
  ],
  qualityTests: ["Rust resistance", "Finishing", "Strength", "Smoothness"],
};
export const contact = {
  name: "Arya Display Rack",
  tagline: "Manufacturer of Supermarket Display Racks & Shopping Trolleys",
  established: 2011,
  nature: "Manufacturer, Factory / Wholesale",
  ceo: "Sandeep Kumar",
  address: "Arya Insulation Ground Floor Plot AT Kh No-13. 18/1 And 8 G Near Cocacola Factory Najafgarh South West Delhi-110043",
  phone: "+91 8587901795",
  phoneHref: "+918587901795",
  email: "aryaindustry36@gmail.com",
  gst: "07ECEPM6891P1ZN",
};

export const media = {
  heroImage: "/hero_banner.png",
  heroVideo: "/bg_main_enhanced_.mp4",
  whyPoster: "/bg_main_poster_.webp",
  whyVideo: "/bg_main_enhanced_.mp4",
  whyCorner: "/hero.webp",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products", dropdown: true },
  { label: "About Us", href: "/about" },
  { label: "Our Articles", href: "/blogs" },  
  { label: "Contact Us", href: "/contact" },
];

export const Footernav = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products", dropdown: true },
  { label: "About Us", href: "/about" },
  { label: "Our Articles", href: "/blogs" },  
  { label: "Contact Us", href: "/contact" },
   { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

const FEATURED = [
  "Double Sided Gondola Retail Display Rack",
  "Single Sided Wall Retail Display Rack",
  "Perforated Back Retail Display Rack",
  "Island Fruit and Vegetable Retail Display Rack"
];

export const products = FEATURED.map((t) => catalogue.find((p) => p.title === t)).filter(Boolean);

export const features = [
  { label: "Quality-Tested Products", icon: "gem" },
  { label: "Customizable Designs", icon: "settings" },
  { label: "Competitive Pricing", icon: "zap" },
  { label: "Pan-India Supply", icon: "headset" },
];

export const steps = [
  { title: "Share Your Requirements", icon: "message" },
  { title: "Get a Custom Design", icon: "ruler" },
  { title: "Manufacturing & Quality Check", icon: "wrench" },
  { title: "Delivery by Road", icon: "truck" },
];

const count = (cat) => catalogue.filter((p) => p.category === cat).length;

export const industries = [
  { name: "Supermarkets & Grocery", image: "/images/industries/store_display_racks.webp", desc: "Gondola, wall and centre racks for every aisle.", cat: "Supermarket & Grocery" },
  { name: "Garment & Apparel", image: "/images/industries/garments_o.png", desc: "Hanging stands, saree racks and nesting tables.", cat: "Garment & Apparel" },
  { name: "Footwear, Beauty & Pharmacy", image: "/images/industries/multi.png", desc: "Shoe, cosmetic and medicine racks.", cat: "Footwear, Beauty & Pharmacy" },
  { name: "Electronics, Books & Gifts", image: "/images/industries/elec.png", desc: "Display racks for electronics, books and gifts.", cat: "Electronics, Books & Gifts" },
  { name: "Fixtures & Accessories", image: "/images/industries/peg.png", desc: "Slatwall, pegboards and custom branded stands.", cat: "Fixtures & Accessories" },
  { name: "Counters, Trolleys & Baskets", image: "/images/industries/cash-checkout-counter.png", desc: "Checkout counters, trolleys and baskets.", cat: "Counters, Trolleys & Baskets" },
].map(({ cat, ...i }) => ({
  ...i,
  stats: [
    { icon: "briefcase", value: String(count(cat)), label: "products" },
    { icon: "shield", value: "100%", label: "made in India" },
    { icon: "chart", value: "Custom", label: "sizes on request" },
  ],
}));

export const testimonials = [
  {
    name: "Vineet Mishra",
    place: "New Delhi",
    project: "Supermarket Display Rack",
    rating: 5, 
    gif: "/testimonials/guy-1.gif",
    image: "/images/industries/store_display_racks.webp",
    review: "Thank you Arya Display Rack, good behaviour and best material.",
    say: "Vineet from New Delhi gave our Supermarket Display Rack five stars and said: good behaviour and best material. Thank you, {name}!",
  },
  {
    name: "Sanjib Debbarma",
    place: "Sonamura, Tripura",
    project: "Supermarket Display Rack",
    rating: 5,
    gif: "/testimonials/guy-2.gif",
    image: "https://unsplash.com/photos/EJNR0CJMaU8/download?force=true&w=900",
    review: "Rated 5 out of 5 for the Supermarket Display Rack.",
    say: "Sanjib from Tripura rated our Supermarket Display Rack 5 out of 5. Thank you, {name}!",
  },
  {
    name: "Sudip Chowdhury",
    place: "Bardhaman, West Bengal",
    project: "Grocery Store Rack",
    rating: 5,
    gif: "/testimonials/guy-3.gif",
    image: "https://unsplash.com/photos/ezeC8-clZSs/download?force=true&w=900",
    review: "Rated 5 out of 5 for the Grocery Store Rack.",
    say: "Sudip from West Bengal rated our Grocery Store Rack 5 out of 5. Thank you, {name}!",
  },
  {
    name: "Santosh",
    place: "Talegaon Dabhade, Maharashtra",
    project: "Wall Display Racks",
    rating: 5,
    gif: "/testimonials/guy-3.gif",
    image: "/products/wall-mounted-cosmetic-retail-display-rack.webp",
    review: "Rated 5 out of 5 for the Wall Display Racks.",
    say: "Santosh from Maharashtra rated our Wall Display Racks 5 out of 5. Thank you, {name}!",
  },
];

export const faqs = [
  {
    question: "What types of display racks do you offer?",
    answer:
      "We manufacture supermarket, gondola, grocery, garment, pharmacy, shoe, book and other display racks, plus counters, shopping trolleys and baskets. Browse the full list in our products section.",
  },
  {
    question: "Can the racks be customized?",
    answer:
      "Yes. We offer customization on the range as per your requirements, including size, shelf count and colour. Custom branded display racks are available on request.",
  },
  {
    question: "What are the racks made of?",
    answer:
      "Most racks are mild steel with a powder-coated finish. We also make stainless steel, iron, wooden and wire racks. Every product is tested for rust resistance, finishing, strength and smoothness.",
  },
  {
    question: "What is the minimum order and delivery time?",
    answer:
      "Minimum order quantity depends on the product, commonly 5 to 15 pieces for display racks. Typical delivery time listed for our racks is 7 to 10 days, and shipments go by road.",
  },
  {
    question: "Do you supply outside Delhi?",
    answer:
      "Yes. We are based in New Delhi and supply customers across India, including Uttar Pradesh, Assam, Tripura, West Bengal and Maharashtra.",
  },
  {
    question: "How do I get a quote?",
    answer:
      "Click Get a Quote, call +91 8587901795 or message us on WhatsApp with your requirement and store size, and we will send you the price.",
  },
];



const img = (seed) => `https://picsum.photos/seed/${seed}/1200/900`

export const gallery = [
  { id: 1, title: "Annual Meet 2026", category: "Events", date: "2026-11-14", location: "New Delhi", image: img("meet"), span: "lg:col-span-2 lg:row-span-2", description: "Highlights from our yearly gathering, with talks, awards and an evening of celebration." },
  { id: 2, title: "Team Workshop", category: "Training", date: "2026-10-02", location: "Pune", image: img("workshop"), span: "", description: "A hands-on session where teams worked through real project challenges together." },
  { id: 3, title: "Community Drive", category: "Social", date: "2026-09-18", location: "Jaipur", image: img("community"), span: "", description: "Volunteers came together to support local families and schools." },
  { id: 4, title: "Product Launch", category: "Events", date: "2026-08-25", location: "Mumbai", image: img("launch"), span: "lg:col-span-2", description: "The first look at our newest offering, shared with partners and customers." },
  { id: 5, title: "Office Opening", category: "Milestones", date: "2026-07-09", location: "Bengaluru", image: img("office"), span: "lg:row-span-2", description: "Doors open at our new workspace, built for collaboration." },
  { id: 6, title: "Award Night", category: "Milestones", date: "2026-06-21", location: "Hyderabad", image: img("award"), span: "lg:col-span-2", description: "Recognising the people whose work made the year memorable." },
  { id: 7, title: "Green Campaign", category: "Social", date: "2026-06-05", location: "Chandigarh", image: img("green"), span: "", description: "A tree plantation drive held on World Environment Day." },
  { id: 8, title: "Leadership Summit", category: "Training", date: "2026-04-12", location: "Gurugram", image: img("summit"), span: "lg:col-span-3", description: "Two days of strategy, mentoring and open conversations about what comes next." },
]