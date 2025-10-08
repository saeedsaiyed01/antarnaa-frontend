import React from "react";
import { FaUserShield, FaHeartbeat, FaHandsHelping } from "react-icons/fa";
import mobileStyles from "./USPsMobile.module.css";

const uspItems = [
  {
    icon: <FaUserShield size={40} />,
    title: "Healing Beyond Medicines",
    subtitle: "Treating the Root, Not Just the Symptoms",
    description:
      "At Antarnaa, we go beyond temporary relief. Instead of merely prescribing medicines, we uncover the root cause of your ailment and restore balance through natural, holistic healing—ensuring long-term wellness and true healing.",
  },
  {
    icon: <FaHeartbeat size={40} />,
    title: "Elite Ayurveda Experts",
    subtitle: "Carefully Chosen for Your Well-Being",
    description:
      "Our team consists of top-tier Ayurvedic doctors, meticulously vetted through a stringent selection process to ensure expert guidance, safety, and care.",
  },
  {
    icon: <FaHandsHelping size={40} />,
    title: "Healing That Doesn't Stop",
    subtitle: "Beyond the Consultation",
    description:
      "We stay with you even after your session! Enjoy free follow-ups for 7 days, allowing us to monitor your recovery and fine-tune your healing process.",
  },
];

const USPs = () => {
  return (
    <section
      className={`z-10 relative pt-10 md:py-16 pb-4 container mx-auto overflow-hidden ${mobileStyles.mobileGradient}`}
    >
      <div className="flex md:flex-col items-start gap-2 md:gap-4 px-4 sm:px-12">
        {/* //left section */}
        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-4 md:gap-4 mb-10 md:mb-0">
          <img
            src="/images/usps/1.png"
            alt=""
            className="rounded-md h-52 md:h-64 hidden md:block"
          />
          <div className="flex flex-col w-full md:w-1/2 gap-4 md:gap-4">
            <h2 className="font-semibold heading md:mb-2 self-center text-green">
              Antarnaa
            </h2>
            <p className="text-lg text-center md:my-4">
              We weave the timeless wisdom of Ayurveda with modern innovation to
              restore harmony between mind, body, and spirit. Rooted in the
              sacred texts of ancient seers, our approach nurtures holistic
              well-being through natural healing, personalized care, and age-old
              remedies. Guided by the profound teachings of Ayurveda, we help
              you embark on a transformative journey toward inner balance,
              vitality, and true wellness.
            </p>
            <img
              src="images/usps/2.png"
              alt=""
              className="rounded-md h-40 w-fit self-end hidden md:block"
            />
            <div className="flex justify-center md:justify-around w-full gap-4 mt-4 md:mt-0 md:gap-0">
              <img
                src="images/usps/3.png"
                alt=""
                className="rounded-md h-44 md:h-56 w-fit block md:hidden"
              />
              <img
                src="images/usps/1.png"
                alt=""
                className="rounded-md h-44 md:h-56 w-fit block md:hidden"
              />
            </div>
          </div>

          <img
            src="images/usps/3.png"
            alt=""
            className="rounded-md h-64 self-start hidden md:block"
          />
        </div>
      </div>
    </section>
  );
};

export default USPs;
