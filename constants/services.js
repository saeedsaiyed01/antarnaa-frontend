import {
  FaHeartbeat,
  FaVenus,
  FaUserAlt,
  FaStethoscope,
  FaHeart,
  FaAppleAlt,
  FaPepperHot,
  FaTint,
  FaChild,
} from "react-icons/fa"; // NEW: additional icons

export const services = [
  {
    speciality: "General Wellness",
    desc: "Holistic health consultations for everyday physical and mental balance.",
    icon: <FaHeartbeat size={40} />,
  },
  {
    speciality: "Women’s Health",
    desc: "Ayurvedic care for hormonal balance, pregnancy, and cycles.",
    icon: <FaVenus size={40} />,
  },
  {
    speciality: "Skin & Hair",
    desc: "Solutions for skin disorders, pigmentation, and hair concerns.",
    icon: <FaUserAlt size={40} />,
  },
  {
    speciality: "Bone & Joint",
    desc: "Ayurvedic relief for joint pain, stiffness, and arthritis.",
    icon: <FaStethoscope size={40} />,
  },
  {
    speciality: "Sexual Wellness",
    desc: "Ayurvedic support for reproductive health and intimacy wellness.",
    icon: <FaHeart size={40} />,
  },
  {
    speciality: "Diabetes & Lifestyle Disorders",
    desc: "Long-term management of sugar levels, fatigue, and metabolism.",
    icon: <FaAppleAlt size={40} />,
  },
  {
    speciality: "Gut, Breath & Nutrition Care",
    desc: "Integrated care for digestion, breathing concerns, and personalized diet planning.",
    icon: <FaPepperHot size={40} />,
  },
  {
    speciality: "Kidney Health",
    desc: "Ayurvedic protocols for CKD management, swelling, and fluid retention.",
    icon: <FaTint size={40} />,
  },
  {
    speciality: "Child Health",
    desc: "Age-specific care for digestion, immunity, and development in children.",
    icon: <FaChild size={40} />,
  },
];
