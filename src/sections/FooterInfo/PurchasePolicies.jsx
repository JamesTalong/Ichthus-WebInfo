import React from "react";

const PurchasePolicies = () => {
  return (
    <div className="container mx-auto px-4 py-8 mt-24">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Warranty Policy</h1>

      <h2 className="text-2xl font-semibold text-gray-700 mb-4">
        Warranty Coverage
      </h2>
      <p className="text-gray-600 mb-4">
        Ichthus Technology guarantees that products purchased in their original
        packaging are free from defects in material and workmanship, under
        normal use, for a period of ONE (1) YEAR from the date of purchase by
        the original customer.
      </p>

      <h2 className="text-2xl font-semibold text-gray-700 mb-4">
        Seven-day Outright Replacement
      </h2>
      <p className="text-gray-600 mb-4">
        Products in new condition, with original packaging and receipt, can be
        returned or exchanged within seven (7) days of purchase. The items must
        be in their original packaging (No Packaging, No Return) along with
        Proof of Purchase. Exclusions and limitations apply.
      </p>

      <h2 className="text-2xl font-semibold text-gray-700 mb-4">
        Standard Warranty
      </h2>
      <p className="text-gray-600 mb-4">
        After seven days, products are no longer eligible for outright
        replacement but can still be submitted for warranty claims within the
        Warranty Period.
      </p>

      <h2 className="text-2xl font-semibold text-gray-700 mb-4">
        Warranty Claims
      </h2>
      <p className="text-gray-600 mb-4">
        To claim a warranty, please bring the following to any Ichthus
        Technology store:
      </p>
      <ul className="list-disc pl-6 text-gray-600 mb-4">
        <li>Item with Ichthus Technology Warranty Sticker</li>
        <li>Proof of Purchase</li>
        <li>"NO RECEIPT, NO WARRANTY POLICY"</li>
      </ul>
      <p className="text-gray-600 mb-4">
        Ichthus Technology reserves the right to assess defective merchandise
        and determine if a replacement is necessary. Warranty claims may take up
        to 30 days, depending on stock availability. If the item is no longer
        available (end-of-life), in-store credit will be issued, which can be
        used for purchasing items of equivalent value. Customers can also add
        cash to the credit for higher-value purchases.
      </p>

      <h2 className="text-2xl font-semibold text-gray-700 mb-4">
        Exclusions and Limitations
      </h2>
      <p className="text-gray-600 mb-4">
        Warranty is void under the following conditions:
      </p>
      <ul className="list-disc pl-6 text-gray-600 mb-4">
        <li>Improper use, neglect, or natural disasters</li>
        <li>Modification or tampering</li>
        <li>Incompatibility issues</li>
        <li>Software-related problems</li>
        <li>No sales receipt</li>
      </ul>
      <p className="text-gray-600 mb-4">
        The following conditions are not covered by the warranty:
      </p>
      <ul className="list-disc pl-6 text-gray-600 mb-4">
        <li>Corrosion</li>
        <li>Missing components or soldered parts</li>
        <li>Internal port damage or broken connectors</li>
        <li>Burnt PCB or chipset</li>
        <li>Tampered or damaged serial number label</li>
        <li>
          LCD damage (e.g., cracked glass, liquid spillage, dead pixels below
          threshold)
        </li>
        <li>Broken or missing cables</li>
        <li>Damage due to natural disasters</li>
      </ul>

      <h1 className="text-3xl font-bold text-gray-800 mb-6 mt-12">
        Return and Refunds Policy
      </h1>

      <h2 className="text-2xl font-semibold text-gray-700 mb-4">
        How to Request a Refund
      </h2>
      <p className="text-gray-600 mb-4">
        To request a refund, send an email to{" "}
        <a
          href="mailto:itshop@ichthustechnology.com"
          className="text-blue-500 underline"
        >
          itshop@ichthustechnology.com
        </a>{" "}
        with the following details:
      </p>
      <ul className="list-disc pl-6 text-gray-600 mb-4">
        <li>Subject: Refund Request</li>
        <li>Body: Order Number, Refund Amount</li>
      </ul>
      <p className="text-gray-600 mb-4">
        An Ichthus Technology Online Sales Representative will contact you
        within 24 hours upon receipt of your email.
      </p>

      <h2 className="text-2xl font-semibold text-gray-700 mb-4">
        How to Return an Item
      </h2>
      <p className="text-gray-600 mb-4">
        Before returning an item, please contact us through our Ichthus
        Technology website or email us at{" "}
        <a
          href="mailto:itshop@ichthustechnology.com"
          className="text-blue-500 underline"
        >
          itshop@ichthustechnology.com
        </a>{" "}
        for instructions on how to proceed with the return.
      </p>

      <h1 className="text-3xl font-bold text-gray-800 mb-6 mt-12">
        Cancellation Policy
      </h1>

      <p className="text-gray-600 mb-4">
        Customers can cancel their orders as long as the order status is still
        pending. The option is available in the “My Orders” section of your
        account. Once the order is tagged as fulfilled, cancellations can no
        longer be requested through the “My Orders” section.
      </p>
      <p className="text-gray-600 mb-4">
        If your order is already out for delivery, cancellations are no longer
        possible. However, delivery rescheduling may be arranged in special
        cases by reaching out to Ichthus Technology through our website chat,
        Facebook page, or email at{" "}
        <a
          href="mailto:itshop@ichthustechnology.com"
          className="text-blue-500 underline"
        >
          itshop@ichthustechnology.com
        </a>
        .
      </p>
      <p className="text-gray-600 mb-4">
        Ichthus Technology reserves the right to cancel orders due to:
      </p>
      <ul className="list-disc pl-6 text-gray-600 mb-4">
        <li>Out-of-stock items</li>
        <li>Failed delivery attempts</li>
        <li>Fraudulent order classification</li>
        <li>Other cases where the order cannot be fulfilled</li>
      </ul>

      <p className="text-gray-600">
        For full details, please refer to the warranty information provided.
      </p>
    </div>
  );
};

export default PurchasePolicies;
