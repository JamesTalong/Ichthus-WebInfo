import React from "react";

const PaymentFAQ = () => {
  return (
    <div className=" bg-white text-black container mx-auto px-4 py-8 mt-24">
      <h2 className="text-2xl font-bold mb-6 border-b pb-2">
        Payment Options for Ichthus Technology
      </h2>

      <section className="mb-8">
        <h3 className="text-xl font-semibold mb-4">Cash on Delivery (COD)</h3>
        <p className="mb-2">
          <strong className="font-medium">
            Minimum order amount requirement for COD:
          </strong>{" "}
          Any amount of purchase is acceptable.
        </p>
        <p className="mb-2">
          <strong className="font-medium">Maximum order amount for COD:</strong>{" "}
          There is no maximum order amount.
        </p>
        <p className="mb-2">
          <strong className="font-medium">
            Cutoff time for same day/express delivery:
          </strong>{" "}
          3:00PM is the cutoff time for same day/express deliveries. Purchases
          after the cutoff will be processed the next day.
        </p>
        <p className="mb-4">
          <strong className="font-medium">
            Areas covered by Ichthus Technology delivery:
          </strong>
        </p>
        <ul className="list-disc pl-5 mb-4">
          <li>
            <strong>Malabon:</strong> San Agustin
          </li>
          <li>
            <strong>Batangas:</strong> Malvar
          </li>
        </ul>
        <p className="mb-2">
          <strong className="font-medium">
            Same day/express delivery charges:
          </strong>{" "}
          A minimum charge of P200 is applied, available upon checkout.
        </p>
      </section>

      <section className="mb-8">
        <h3 className="text-xl font-semibold mb-4">
          Upcoming Online Payment Options
        </h3>
        <p>
          We are excited to announce that Ichthus Technology will soon offer
          online payment methods to make your transactions more convenient. Stay
          tuned for updates!
        </p>
      </section>

      <section className="bg-gray-100 p-4 rounded-lg">
        <h4 className="text-lg font-semibold text-red-600 mb-2">
          Important Note
        </h4>
        <p>
          For orders paid with credit or debit card in the future, kindly
          present the card used for payment and a valid Primary ID upon
          delivery. If the card is not in your name, please provide an
          authorization letter from the cardholder. Failure to provide these may
          result in order cancellation.
        </p>
      </section>
    </div>
  );
};

export default PaymentFAQ;
