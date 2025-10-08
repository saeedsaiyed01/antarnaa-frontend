import React from "react";
import Head from "next/head";

const ShippingPolicy = () => {
  return (
    <>
      <Head>
        <title>Shipping Policy - Antarnaa</title>
      </Head>
      <main className="max-w-3xl mx-auto p-8 md:p-16 font-sans text-gray-800 bg-white">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-8 mt-12 md:mt-0">
          Shipping Policy
        </h1>
        <p className="leading-relaxed mb-8">
          At Antarnaa, we are dedicated to ensuring your orders are delivered
          accurately, securely, and on time. Your satisfaction and convenience
          are of utmost importance to us.
        </p>
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2 uppercase">1. Service Locations</h2>
          <ul className="list-disc ">
            <li>
              We offer shipping across PAN India, covering all major cities.
            </li>
            <li>
              We also cater to international deliveries for patients residing in
              select major countries.
            </li>
          </ul>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2 uppercase">2. Shipping Partners</h2>
          <ul className="list-disc ">
            <li>
              To guarantee safe and timely deliveries, we partner with reputed
              courier services.
            </li>
            <li>
              Orders are dispatched through trusted partners like India Post and
              Desk to Desk Courier &amp; Cargo (DTDC).
            </li>
          </ul>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2 uppercase">
            3. Delivery Address Policy
          </h2>
          <ul className="list-disc ">
            <li>Each order can be shipped to only one destination address.</li>
            <li>
              If you require delivery to multiple locations, please contact our
              team in advance with the complete address details.
            </li>
          </ul>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2 uppercase">
            4. Payment Terms for Shipping
          </h2>
          <ul className="list-disc ">
            <li>All orders must be prepaid.</li>
            <li>We currently do not offer Cash on Delivery (COD) services.</li>
            <li>
              Customers are required to complete advance payment to confirm and
              process their medicine orders.
            </li>
          </ul>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2 uppercase">5. Delivery Timelines</h2>
          <ul className="list-disc ">
            <li>
              Once your consultation is complete, your medicines are carefully
              packed and dispatched.
            </li>
            <li>
              Orders are typically delivered within 10–12 business days (Monday
              to Saturday).
            </li>
          </ul>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2 uppercase">
            6. Order Condition and Returns
          </h2>
          <ul className="list-disc ">
            <li>
              If your order is received in damaged or unsatisfactory condition,
              you have the right to refuse the delivery.
            </li>
            <li>
              In such cases, we will promptly address the issue and ensure you
              receive a properly packaged replacement at the earliest.
            </li>
          </ul>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2 uppercase">7. Order Tracking</h2>
          <ul className="list-disc ">
            <li>
              After dispatch, you will receive a tracking ID to monitor the
              status of your shipment.
            </li>
          </ul>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2 uppercase">8. Order Tracking Links</h2>
          <ul className="list-disc ">
            <li>
              India Post Orders:{" "}
              <a
                href="https://www.indiapost.gov.in"
                className="text-blue-600 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                https://www.indiapost.gov.in
              </a>
            </li>
            <li>
              DTDC Orders:{" "}
              <a
                href="https://trackcourier.io/dtdc-tracking"
                className="text-blue-600 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                https://trackcourier.io/dtdc-tracking
              </a>
            </li>
          </ul>
        </section>
        <section>
          <h2 className="text-xl font-semibold mb-2 uppercase">
            For Shipping-related Queries
          </h2>
          <p className="leading-relaxed">
            For any shipping-related queries or assistance, please contact us:
          </p>
          <p>📧 Email: <a className="font-semibold mt-2 hover:text-blue-600 hover:underline" href = 'mailto:support@antarnaa.com'>support@antarnaa.com</a></p>
        </section>
      </main>
    </>
  );
};

export default ShippingPolicy;
