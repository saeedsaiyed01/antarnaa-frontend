"use client";
import Hero from "@/components/landingPage/Hero";
import USPs from "@/components/landingPage/USPs";
import WhyUs from "@/components/landingPage/WhyUs";
import { blogContent as posts } from "@/constants/blogContent";
import Doctors from "@/components/landingPage/Doctors";
import { links } from "@/constants/links";
import Link from "next/link";
import BookingPopup from "@/components/BookingPopup/BookingPopup";
import { useState } from "react";
import { FaRegCalendarAlt } from "react-icons/fa";

export default function Home() {
  const [showPopup, setShowPopup] = useState(false);

  const faqs = [
    {
      question: "Are Ayurvedic mineral treatments safe?",
      answer:
        "Ayurvedic mineral treatments are safe when used under the supervision of a qualified Ayurvedic doctor. Correct diagnosis, high-quality preparation, and precise dosing are critical. We strongly advise consulting experienced practitioners rather than opting for self-medication.",
    },
    {
      question: "How long does it take for Ayurvedic treatments to work?",
      answer:
        "Ayurvedic treatments work by addressing the root cause of the disease, not just the symptoms. Therefore, results may take longer compared to modern medicine. The healing timeline varies based on individual health conditions, adherence to recommendations, and the body's natural response to treatment. Consistency and patience are key.",
    },
    {
      question:
        "How is Antarnaa different from other Ayurvedic telemedicine platforms?",
      answer:
        "Antarnaa stands apart by prioritizing authentic Ayurveda. Our experienced doctors focus on genuine healing, not just medicine sales. Every treatment plan is rooted in classical Ayurvedic texts, and the medicines used are carefully chosen, tested, and trusted for their efficacy and safety.",
    },
    {
      question: "How is Ayurveda different from modern science?",
      answer:
        "Ayurveda is an ancient science that views the human body as a combination of five elements — earth, water, fire, air, and space — and governed by the three doshas: Vata, Pitta, and Kapha. One of the core principles of Ayurveda is the recognition that every individual is unique. Unlike modern medicine, which often uses standardized treatments, Ayurveda studies each person's unique constitution (Prakriti) and their current imbalances (Vikriti) to offer personalized healing. It understands that diseases arise not just from pathogens, but from imbalances influenced by diet (Aahar), lifestyle (Vihar), and environment (Mausam). Treatment in Ayurveda is deeply individualized, aiming to restore harmony specific to each person's mind-body nature, rather than applying a one-size-fits-all approach.",
    },
  ];
  return (
    <>
      <Hero />
      <USPs />
      <WhyUs />
      <Doctors />
      {/*  Blog Preview Section */}
      <section
        className="py-12 md:pt-18 bg-muted bg-gradient-to-b from-green-50 to-white"
        id="blog"
      >
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="heading mb-4 font-semibold text-green">
              Awaken your inner
              <br /> wisdom with Ayurveda
            </h2>
            <p className="text-lg max-w-2xl mx-auto">
              Our blog brings you practical tips, timeless teachings from
              Charaka Samhita, and insights <br className="md:hidden" /> for
              holistic healing and conscious living — all <br /> in tune with
              body, mind, and spirit.
            </p>
          </div>
          <section className="pt-16 md:py-16 px-4 bg-gradient-to-b from-white to-gray-50">
            <div className="container mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {posts.map((post, index) => (
                  <Link key={index} href={`/blog/${post.slug}`}>
                    <div className="group rounded-xl overflow-hidden shadow-xl cursor-pointer transform transition hover:-translate-y-1 hover:shadow-2xl relative">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-56 object-cover transform transition duration-300 group-hover:scale-105"
                      />
                      <div className="p-6 bg-white">
                        <h3 className="text-2xl font-semibold mb-3 text-green group-hover:text-primary transition">
                          {post.title}
                        </h3>
                        <p className="text-gray-600 mb-4 leading-relaxed">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center text-gray-500 text-sm">
                          <FaRegCalendarAlt className="mr-2" />
                          <span>{post.date}</span>
                        </div>
                        <button className="absolute bottom-4 right-4 bg-green text-white py-1 px-3 rounded-full text-xs opacity-0 cursor-pointer group-hover:opacity-100 transition">
                          Read More
                        </button>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <div className="text-center mt-12">
            {/* <Link
              href={links.blog}
              className="text-lg font-semibold border-2 border-green text-green px-8 py-3 rounded-full transition-all duration-300 hover:bg-green hover:text-white"
            >
              Read More Articles
            </Link> */}
          </div>
        </div>
      </section>
      {/* FAQs */}
      <section className="px-6 md:pt-12 pb-4 md:px-12 lg:px-24 bg-white text-gray-900">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          {/* Left Side */}
          <div className="flex  text-left flex-col justify-center">
            <h2 className="heading md:text-left text-center font-semibold mb-4 text-green">
              FAQs
            </h2>
            <p className="md:text-left text-lg text-center">
              Discover answers to your most pressing <br /> questions about
              Ayurveda and our services.
            </p>
          </div>

          {/* Right Side */}
          <div className="md:col-span-2 space-y-6">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="border-b border-gray-200 pb-4 group"
              >
                <summary className="cursor-pointer text-lg font-semibold group-open:text-primary transition">
                  {faq.question}
                </summary>
                <p className="mt-2 text-gray-700">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      {/* CTA Section - More impactful */}
      <section className="pt-20 pb-26 md:py-28 bg-gradient-to-r from-primary to-primary/80 relative overflow-hidden">
        {/* Abstract shapes in the background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white/20 rounded-full filter blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/20 rounded-full filter blur-3xl transform translate-x-1/2 translate-y-1/2"></div>
        </div>

        <div className="container text-center relative z-10">
          <h2 className=" mb-6 heading font-semibold tracking-tight text-green">
            Begin Your Wellness Journey Today
          </h2>
          <p className="text-xl max-w-2xl mx-auto mb-10">
            Take the first step toward a<br className="md:hidden" /> balanced,
            healthier life with personalized Ayurvedic care
          </p>

          <button
            onClick={() => setShowPopup(true)}
            className="inline-block text-lg bg-green-900 hover:bg-green-700 text-white py-2 md:py-3 px-6 font-medium rounded-full transition-colors duration-300"
          >
            Book Consultation
          </button>
        </div>
        <BookingPopup
          isOpen={showPopup}
          onClose={() => setShowPopup(false)}
          onSubmit={(data) => {
            console.log("Booking submitted:", data);
            setShowPopup(false);
          }}
        />
      </section>
    </>
  );
}
