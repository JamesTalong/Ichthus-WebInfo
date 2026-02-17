import React from "react";

const WarrantyInformation = () => {
  return (
    <div className="container mx-auto px-4 py-8 mt-24">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Warranty Information
      </h1>

      <p className="text-gray-600 mb-4">
        Ichthus Technology warrants its products in their original packaging
        against defects in materials and workmanship when used for their
        intended purposes for ONE (1) YEAR from the original purchase date.
      </p>

      <p className="text-gray-600 mb-4">
        Ichthus Technology allows replacement of defective items within seven
        (7) days of purchase. Return the item(s) in their original packaging
        with proof of purchase.
      </p>

      <div className="my-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-2">
          Warranty Support Exceptions
        </h2>

        <table className="table-auto w-full mt-4">
          <thead>
            <tr>
              <th className="px-4 py-2 text-left text-gray-700">Items</th>
              <th className="px-4 py-2 text-left text-gray-700">
                Warranty Period
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border px-4 py-2">Chairs, Tables, PC Cases</td>
              <td className="border px-4 py-2">7 days</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">Keyboards</td>
              <td className="border px-4 py-2">6 months</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">Chassis Fans, CPU Coolers</td>
              <td className="border px-4 py-2">6 months</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">CCTV Cameras</td>
              <td className="border px-4 py-2">6 months</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">
                Accessories, Cables, Apparel, Freebies, Gaming Surfaces
              </td>
              <td className="border px-4 py-2">No warranty</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">
                Software (e.g., Anti-virus, OS, Office)
              </td>
              <td className="border px-4 py-2">No warranty*</td>
            </tr>
          </tbody>
        </table>
        <p className="text-gray-600 mt-2">
          *For specific warranty periods, refer to individual product listings.
        </p>
      </div>

      <div className="my-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-2">
          Warranty Exclusions
        </h2>
        <ul className="list-disc pl-6 text-gray-600">
          <li className="mb-2">
            Damage caused by improper use, negligence, or natural events (e.g.,
            burns, dents, cracks, missing/soldered parts, insect damage,
            incorrect voltage, or damage due to flooding, fire, or earthquakes)
          </li>
          <li className="mb-2">
            Modification or tampering with warranty seals
          </li>
          <li className="mb-2">Damage or loss due to incompatibility</li>
          <li className="mb-2">Scratches or cracks on LCD screens</li>
          <li className="mb-2">Monitor defects with more than 5 dead pixels</li>
          <li className="mb-2">Altered or missing serial numbers</li>
          <li className="mb-2">Software-related issues</li>
          <li className="mb-2">
            No purchase receipt for items still under warranty
          </li>
        </ul>
      </div>

      <div className="my-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-2">
          Retail Warranty Claims Process
        </h2>
        <p className="text-gray-600 mb-4">
          Submit all claims with a completed Ichthus Technology Return Form,
          available on our website, along with proof of purchase.
        </p>
        <ul className="list-disc pl-6 text-gray-600">
          <li className="mb-2">
            Ichthus Technology will review claims and notify the customer within
            24 hours regarding their validity.
          </li>
          <li className="mb-2">
            If valid, visit the nearest Ichthus Technology retail store with
            your receipt, or ship the item to one.
          </li>
          <li className="mb-2">
            A Warranty Service Form will be provided to process the warranty
            claim, which may take up to 30 days.
          </li>
          <li className="mb-2">
            Once the replacement is available, Ichthus Technology will notify
            the customer.
          </li>
        </ul>
      </div>

      <div className="my-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-2">
          E-commerce and Online Warranty Claims Process
        </h2>
        <p className="text-gray-600 mb-4">
          For purchases on Lazada or Shopee, initiate returns through their
          platforms within 7 days. After 7 days, submit a claim through our
          website with the Return Form and proof of purchase. The rest of the
          process follows the same steps as in-store claims.
        </p>
        <p className="text-gray-600">
          Ensure that products are returned in their original packaging or
          equally protective packaging.
        </p>
      </div>

      <div className="my-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-2">
          Warranty Disclaimer
        </h2>
        <p className="text-gray-600 mb-4">
          Ichthus Technology reserves the right to determine if a product is
          defective and to replace it if necessary. Warranty claims may take up
          to 30 days, depending on stock availability and repair or replacement
          timelines from suppliers. If the item is discontinued or requires
          major repairs, this may extend the process.
        </p>
        <p className="text-gray-600">
          For end-of-life items, Ichthus Technology will issue store credits
          (valid for 6 months) equivalent to the item’s value, which can be used
          toward other purchases.
        </p>
      </div>

      <div className="my-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-2">
          Return and Refund Claims
        </h2>
        <p className="text-gray-600 mb-4">
          Customers must contact Ichthus Technology via email or customer
          service chat for return or refund requests. Upon receiving the
          request, our team will validate it.
        </p>
        <p className="text-gray-600 mb-4">
          If approved, the customer will be instructed to return the item, which
          Ichthus Technology will then inspect.
        </p>
        <p className="text-gray-600 mb-4">
          Refunds will be processed by our Finance Team within 7-14 days, with
          the method depending on the original payment mode:
        </p>
        <ul className="list-disc pl-6 text-gray-600">
          <li className="mb-2">
            For COD payments, refunds will be credited within 10 days.
          </li>
          <li className="mb-2">
            For XendIT_Ewallet payments, refunds will be credited within 10
            days.
          </li>
          <li className="mb-2">
            For XendIT_Card payments, it may take up to 21 days to reverse the
            transaction.
          </li>
          <li className="mb-2">
            For Billease payments, refunds will be reversed within 10 days.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default WarrantyInformation;
