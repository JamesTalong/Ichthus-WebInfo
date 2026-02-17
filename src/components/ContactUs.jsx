import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faFacebook } from "@fortawesome/free-brands-svg-icons";

const ContactUs = () => {
  const location = useLocation();

  // State for form fields
  const [inquireType, setInquireType] = useState("");
  const [title, setTitle] = useState("");
  const [customInquireType, setCustomInquireType] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  // Predefined titles for each type
  const hardwareTitles = [
    "Hardware Provisioning",
    "IT Managed Services",
    "Networking Solutions",
    "Biometrics & Door Access Control",
    "Mounting of Projectors & Screen Walls",
    "PABX / INTERCOM System",
    "CCTV Installation",
  ];
  const softwareTitles = [
    "IT Consulting and Management",
    "Software Development",
    "SAP Software Solutions",
    "Website Design and Development",
    "Warehouse Management System (WMS)",
  ];
  const solutionTitles = [
    "Human Resource Information System (HR7)",
    "Point of Sales (POS) System",
    "Parking System",
  ];

  // Run on component mount to check for passed state
  useEffect(() => {
    if (location.state) {
      const { inquireType, title } = location.state;

      // Set state if data was passed from another page
      setInquireType(inquireType || "");
      setTitle(title || "");
    }
  }, [location.state]);

  const handleSend = () => {
    const subject = `${inquireType} - ${title || customInquireType}`;
    const body = `Full Name: ${name}
Company: ${company}
Email: ${email}
Phone: ${phone}

Message:
${message}`;

    return `mailto:itshop@ichthustechnology.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="my-10 py-20 pt-40 bg-gradient-to-b from-gray-100 to-white">
      <div className="grid sm:grid-cols-2 gap-16 p-8 mx-auto max-w-6xl bg-white shadow-xl rounded-lg">
        {/* Contact Information */}
        <div className="flex flex-col justify-center">
          <h1 className="text-4xl font-bold text-gray-800">Let's Talk</h1>
          <p className="text-gray-500 mt-4 leading-relaxed">
            Got a big idea to develop and need assistance? Reach out to us—we'd
            love to hear about your project and how Ichthus Technology can help.
          </p>

          <div className="mt-12">
            <h2 className="text-xl font-bold text-gray-700">Email</h2>
            <ul className="mt-4">
              <li className="flex items-center">
                <div className="bg-gray-200 h-12 w-12 rounded-full flex items-center justify-center">
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    size="lg"
                    color="#ff5733"
                  />
                </div>
                <a
                  href="mailto:itshop@ichthustechnology.com"
                  className="ml-4 text-lg text-gray-700 hover:text-orange-500"
                >
                  <strong>itshop@ichthustechnology.com</strong>
                </a>
              </li>
            </ul>
          </div>

          <div className="mt-12">
            <h2 className="text-xl font-bold text-gray-700">Socials</h2>
            <ul className="flex mt-4 space-x-4">
              <li>
                <a
                  href="https://www.facebook.com/IchthusTechnology"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-gray-200 h-12 w-12 rounded-full flex items-center justify-center hover:bg-orange-500"
                >
                  <FontAwesomeIcon
                    icon={faFacebook}
                    size="lg"
                    color="#3b5998"
                  />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Form */}
        <form className="flex flex-col justify-center">
          <h1 className="text-4xl font-bold text-gray-800">Get In Touch</h1>

          <div className="mt-6">
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-gray-100 h-12 rounded-lg shadow-lg border-none outline-none px-6 py-2 focus:ring-2 focus:ring-orange-500"
              required
            />
          </div>
          <div className="mt-6">
            <input
              type="text"
              placeholder="Company (Optional)"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full bg-gray-100 h-12 rounded-lg shadow-lg border-none outline-none px-6 py-2 focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div className="mt-6">
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-gray-100 h-12 rounded-lg shadow-lg border-none outline-none px-6 py-2 focus:ring-2 focus:ring-orange-500"
              required
            />
          </div>
          <div className="mt-6">
            <input
              type="text"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-gray-100 h-12 rounded-lg shadow-lg border-none outline-none px-6 py-2 focus:ring-2 focus:ring-orange-500"
              required
            />
          </div>

          {/* Inquire Type Dropdown */}
          <div className="mt-6">
            <select
              value={inquireType}
              onChange={(e) => setInquireType(e.target.value)}
              className="w-full bg-gray-100 h-12 rounded-lg shadow-lg border-none outline-none px-6 py-2 focus:ring-2 focus:ring-orange-500"
            >
              <option value="">Inquire Type</option>
              <option value="software">Software</option>
              <option value="hardware">Hardware</option>
              <option value="solution">Solution</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Custom Inquire Type Input */}
          {inquireType === "other" && (
            <div className="mt-6">
              <input
                type="text"
                placeholder="Please specify your inquire type"
                value={customInquireType}
                onChange={(e) => setCustomInquireType(e.target.value)}
                className="w-full bg-gray-100 h-12 rounded-lg shadow-lg border-none outline-none px-6 py-2 focus:ring-2 focus:ring-orange-500"
              />
            </div>
          )}

          {/* Title Dropdown based on Inquire Type */}
          {inquireType && inquireType !== "other" && (
            <div className="mt-6">
              <select
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-gray-100 h-12 rounded-lg shadow-lg border-none outline-none px-6 py-2 focus:ring-2 focus:ring-orange-500"
              >
                <option value="">Select Title</option>
                {(inquireType === "software"
                  ? softwareTitles
                  : inquireType === "hardware"
                  ? hardwareTitles
                  : solutionTitles
                ).map((titleOption) => (
                  <option key={titleOption} value={titleOption}>
                    {titleOption}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="mt-6">
            <textarea
              rows="4"
              placeholder="Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-gray-100 rounded-lg shadow-lg border-none outline-none px-6 py-2 focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div className="mt-8">
            <a
              href={handleSend()}
              className="text-white bg-orange-600 hover:bg-orange-800 rounded-full shadow-lg px-6 py-3 transition-all duration-300"
            >
              Send Message
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactUs;
