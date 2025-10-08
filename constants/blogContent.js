import { GutBrainAxisBlog, WaterTimingBlog, AyurvedicSleepBlog } from "./blogHtml";

export const blogContent = [
  {
    title: "Gut-Brain Axis: How Ayurveda Explained It Thousands of Years Ago",
    excerpt:
      "Modern science talks about the gut-brain connection. Ayurveda knew it all along. Here’s how ancient wisdom explains this vital link.",
    author: "Dr. Ananya Sharma",
    date: "May 16, 2025",
    image: "/images/blog/1.jpg",
    slug: "understanding-your-dosha",
    component: <GutBrainAxisBlog/>
  },
  {
    title: "Best Time to Drink Water While Eating – According to Ayurveda",
    excerpt:
      "Water during meals—yes or no? Ayurveda gives clear guidance on the right time and way to drink it for better digestion.",
    author: "Dr. Vikram Patel",
    date: "May 9, 2025",
    image: "/images/blog/2.jpg",
    slug: "seasonal-eating-spring",
    component: <WaterTimingBlog/>
  },
  {
    title:
      "Sleep Cycle According to Ayurveda: When & How to Sleep for True Rest",
    excerpt:
      "Your sleep quality depends on more than just hours. Ayurveda shows how aligning with nature's rhythm improves rest and healing.",
    author: "Dr. Meera Agarwal",
    date: "May 24, 2025",
    image: "/images/blog/3.jpg",
    slug: "science-of-abhyanga",
    component: <AyurvedicSleepBlog/>
  },
];
