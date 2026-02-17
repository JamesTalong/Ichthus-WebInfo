import React from "react";

const Delivery = () => {
  return (
    <div className="container mx-auto px-4 py-8 mt-24">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Service Area Directory
      </h1>

      <p className="text-gray-600 mb-4">
        At Ichthus Technology, we prioritize convenience by making our services
        easily accessible to all. Our Service Area Directory is a powerful tool
        designed to help you quickly determine if we serve your area.
      </p>

      <p className="text-gray-600 mb-4">
        Our extensive network covers Metro Manila, Luzon, Visayas, and Mindanao,
        and we're constantly expanding to reach more regions. Use the directory
        to check our serviceability in your location—we ensure data accuracy
        with regular updates.
      </p>

      <p className="text-gray-600 mb-4">
        Simply select your area from the drop-down list, and the directory will
        provide instant feedback. Trust Ichthus Technology for up-to-date,
        reliable information.
      </p>

      <p className="text-gray-600 mb-4">
        We are proud to offer Express and Same-Day Delivery services within
        Metro Manila and nearby areas, ensuring fast and efficient service.
        Thank you for choosing Ichthus Technology!
      </p>

      <div className="my-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-2">
          Delivery Information
        </h2>

        <table className="table-auto w-full mt-4">
          <thead>
            <tr>
              <th className="px-4 py-2 text-left text-gray-700">Weight (kg)</th>
              <th className="px-4 py-2 text-left text-gray-700">
                Shipping Rates (₱)
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border px-4 py-2">Up to 20kg</td>
              <td className="border px-4 py-2">₱180.00 - ₱600.00</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="my-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-2">
          Buy Online, Pick Up In Store
        </h2>
        <p className="text-gray-600">
          Take advantage of our service! Shop online and pick up your orders at
          our Malabon or Batangas locations. Enjoy hassle-free shopping and
          quick pickups.
        </p>
      </div>

      <div className="my-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-2">
          Delivery Services
        </h2>
        <p className="text-gray-600 mb-2">
          We now offer nationwide delivery services. In select areas of Metro
          Manila, receive your purchases within 2 hours with our fastest
          service, and 2-7 days for the rest of Luzon, Visayas, and Mindanao.
        </p>

        <h3 className="text-lg font-semibold text-gray-700 mt-4">
          Important Notes:
        </h3>
        <ul className="list-disc pl-6 text-gray-600">
          <li className="mb-2">
            If someone else is receiving your order, please prepare an
            authorization letter and valid ID.
          </li>
          <li className="mb-2">
            Track your order via the "Track My Order" link on our website or
            through your account.
          </li>
          <li className="mb-2">
            Delivery may be delayed due to weather or quarantine restrictions.
          </li>
          <li className="mb-2">
            Cash on Delivery (COD) is available for orders under ₱50,000 within
            Metro Manila and Greater Manila.
          </li>
        </ul>
      </div>

      <div className="my-6">
        <h3 className="text-lg font-semibold text-gray-700">Contact Us</h3>
        <p className="text-gray-600">
          For further assistance, please fill out our inquiry form or email us
          at{" "}
          <a
            href="mailto:itshop@ichthustechnology.com"
            className="text-blue-500 underline"
          >
            itshop@ichthustechnology.com
          </a>
          .
        </p>
      </div>
    </div>
  );
};

export default Delivery;
