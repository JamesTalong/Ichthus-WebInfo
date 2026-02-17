import { shieldTick, support, truckFast } from "../assets/icons";

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about-us", label: "About Us" },
  { href: "#services", label: "Services" },
  { href: "/contact-us", label: "Contact Us" },
];

export const statistics = [
  { value: "1k+", label: "Products" },
  { value: "500+", label: "Industry Partners" },
  { value: "250k+", label: "Clients" },
];

export const services = [
  {
    imgURL: support,
    label: "OUR PROMISE",
    subtext:
      "At Ichthus Technology, we take a holistic approach to IT.We offer end-to-end services to cater to your company’s unique hardware and software requirements.",
  },
  {
    imgURL: shieldTick,
    label: "OUR HISTORY",
    subtext:
      "Ichthus Technology was founded in 2013 by a group of IT professionals with 9 years of combined experience. Back then, the team offered purely IT consulting and servicing to local companies.Five years later, the company was officially established, allowing us direct access to hardware distributors making our service truly end-to-end.",
  },
  {
    imgURL: truckFast,
    label: "OUR PRODUCTS",
    subtext: `We offer a comprehensive line of products ranging from workstations, laptops, printers, to more complex IT infrastructures.

Our product offerings include: 

- Laptops & desktops                           - CCTV Cameras
- Printers & inks                                   - PABX/Intercom
- Computer parts & accessories         - Biometrics system
- Servers & workstations                     - Projectors & screen walls
- NAS & storage devices                      - Software licenses `,
  },
];
