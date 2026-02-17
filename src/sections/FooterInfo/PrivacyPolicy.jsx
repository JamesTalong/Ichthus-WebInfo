import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="container mx-auto px-4 py-8 mt-24">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Privacy Policy</h1>
      <p className="text-gray-600 mb-4">
        This Privacy Policy describes how your personal information is
        collected, used, and shared when you visit or make a purchase from
        itshop.ph (the “Site”).
      </p>

      <h2 className="text-xl font-semibold text-gray-700 mb-4">
        Personal Information We Collect
      </h2>
      <p className="text-gray-600 mb-4">
        When you visit the Site, we automatically collect certain information
        about your device, including your web browser, IP address, time zone,
        and cookies installed on your device. Additionally, as you browse, we
        collect information on the individual web pages or products you view,
        what websites referred you to the Site, and how you interact with the
        Site. This is “Device Information.”
      </p>
      <p className="text-gray-600 mb-4">We collect Device Information using:</p>
      <ul className="list-disc pl-6 mb-4">
        <li>Cookies</li>
        <li>Log files</li>
        <li>Web beacons, tags, and pixels</li>
      </ul>

      <p className="text-gray-600 mb-4">
        When making a purchase or attempting to do so, we collect information
        from you including your name, billing address, shipping address, payment
        details, email address, and phone number. This is “Order Information.”
      </p>

      <h2 className="text-xl font-semibold text-gray-700 mb-4">
        How Do We Use Your Personal Information?
      </h2>
      <p className="text-gray-600 mb-4">
        We use Order Information to fulfill orders, communicate with you, screen
        for fraud, and when in line with your preferences, provide information
        or advertising. Device Information is used to screen for fraud (e.g., IP
        address) and to improve and optimize our Site.
      </p>

      <h2 className="text-xl font-semibold text-gray-700 mb-4">
        Sharing Your Personal Information
      </h2>
      <p className="text-gray-600 mb-4">
        We share your Personal Information with third parties to assist in using
        it as described above. For example, we use Shopify for our online store
        and Google Analytics to understand Site usage. We may also share
        Personal Information to comply with laws or for targeted advertising.
      </p>

      <h2 className="text-xl font-semibold text-gray-700 mb-4">Do Not Track</h2>
      <p className="text-gray-600 mb-4">
        We do not alter data collection when we see a Do Not Track signal from
        your browser.
      </p>

      <h2 className="text-xl font-semibold text-gray-700 mb-4">Your Rights</h2>
      <p className="text-gray-600 mb-4">
        If you are a European resident, you have the right to access your
        personal information and to ask for corrections or deletion. If you
        would like to exercise this right, contact us via the information
        provided below.
      </p>

      <h2 className="text-xl font-semibold text-gray-700 mb-4">
        Data Retention
      </h2>
      <p className="text-gray-600 mb-4">
        When you place an order through the Site, we maintain your Order
        Information unless you ask us to delete it.
      </p>

      <h2 className="text-xl font-semibold text-gray-700 mb-4">Minors</h2>
      <p className="text-gray-600 mb-4">
        The Site is not intended for individuals under the age of 18.
      </p>

      <h2 className="text-xl font-semibold text-gray-700 mb-4">Changes</h2>
      <p className="text-gray-600 mb-4">
        We may update this policy from time to time to reflect changes to our
        practices or for legal reasons.
      </p>

      <h2 className="text-xl font-semibold text-gray-700 mb-4">Contact Us</h2>
      <p className="text-gray-600 mb-4">
        For more information, please contact us via email at{" "}
        <a
          href="mailto:itshop@ichthustechnology.com"
          className="text-blue-500 underline"
        >
          itshop@ichthustechnology.com
        </a>
        .
      </p>
    </div>
  );
};

export default PrivacyPolicy;
