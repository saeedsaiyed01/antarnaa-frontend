/**
 * Utility for generating placeholder images
 * In a real app you would replace these with actual image imports
 */

export const placeholderImages = {
  hero: "https://images.unsplash.com/photo-1584467541268-b040f83be3fd?q=80&w=2940&auto=format&fit=crop",
  mission:
    "https://images.unsplash.com/photo-1603015268971-f12d19b2a958?q=80&w=2787&auto=format&fit=crop",
  doctors: {
    doctor1:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2940&auto=format&fit=crop",
    doctor2:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=2940&auto=format&fit=crop",
    doctor3:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=2787&auto=format&fit=crop",
    placeholder:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2940&auto=format&fit=crop",
  },
  testimonials: {
    testimonial1:
      "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=2940&auto=format&fit=crop",
    testimonial2:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2787&auto=format&fit=crop",
    testimonial3:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2888&auto=format&fit=crop",
    placeholder:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=2787&auto=format&fit=crop",
  },
  team: {
    member1:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=2787&auto=format&fit=crop",
    member2:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=2861&auto=format&fit=crop",
    member3:
      "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?q=80&w=2787&auto=format&fit=crop",
    member4:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2874&auto=format&fit=crop",
    placeholder:
      "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=2940&auto=format&fit=crop",
  },
  login:
    "https://images.unsplash.com/photo-1552693673-1bf958298935?q=80&w=2787&auto=format&fit=crop",
  treatments: {
    ayurvedicMassage:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2940&auto=format&fit=crop",
    herbology:
      "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?q=80&w=2940&auto=format&fit=crop",
    yoga: "https://images.unsplash.com/photo-1545389336-cf090694435e?q=80&w=2940&auto=format&fit=crop",
    meditation:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=2702&auto=format&fit=crop",
    nutrition:
      "https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=2940&auto=format&fit=crop",
    detox:
      "https://images.unsplash.com/photo-1565895405227-31cffbe0cf86?q=80&w=2940&auto=format&fit=crop",
    placeholder:
      "https://images.unsplash.com/photo-1616360151857-3914da252b47?q=80&w=2940&auto=format&fit=crop",
  },
  blog: {
    post1:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2940&auto=format&fit=crop",
    post2:
      "https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?q=80&w=2787&auto=format&fit=crop",
    post3:
      "https://images.unsplash.com/photo-1523165945512-d8e4c5debe19?q=80&w=2815&auto=format&fit=crop",
    post4:
      "https://images.unsplash.com/photo-1517364148133-db664fea3434?q=80&w=2903&auto=format&fit=crop",
    placeholder:
      "https://images.unsplash.com/photo-1483058712412-4245e9b90334?q=80&w=2940&auto=format&fit=crop",
  },
  default:
    "https://images.unsplash.com/photo-1584467541268-b040f83be3fd?q=80&w=2940&auto=format&fit=crop",
};

/**
 * Helper function to get placeholder Image URL
 * Replace this with your actual image loading logic in production
 */
export function getImagePath(imagePath) {
  if (!imagePath) return placeholderImages.default;

  // Parse the path to get the image
  const parts = imagePath.split("/");
  const section = parts[1]; // e.g., 'images'
  const category = parts[2]; // e.g., 'treatments'
  let filename = parts[parts.length - 1]; // e.g., 'ayurvedicMassage.jpg'
  filename = filename.split(".")[0]; // Remove extension

  // Handle different image categories
  if (section === "images") {
    if (filename === "hero-image") {
      return placeholderImages.hero;
    } else if (filename === "mission") {
      return placeholderImages.mission;
    } else if (filename === "login-background") {
      return placeholderImages.login;
    } else if (category === "treatments") {
      return (
        placeholderImages.treatments[filename] ||
        placeholderImages.treatments.placeholder
      );
    } else if (filename.startsWith("doctor-") || category === "doctors") {
      const num = filename.split("-")[1];
      return (
        placeholderImages.doctors[`doctor${num}`] ||
        placeholderImages.doctors.placeholder
      );
    } else if (
      filename.startsWith("testimonial-") ||
      category === "testimonials"
    ) {
      const num = filename.split("-")[1];
      return (
        placeholderImages.testimonials[`testimonial${num}`] ||
        placeholderImages.testimonials.placeholder
      );
    } else if (filename.startsWith("team-") || category === "team") {
      const num = filename.split("-")[1];
      return (
        placeholderImages.team[`member${num}`] ||
        placeholderImages.team.placeholder
      );
    } else if (category === "blog") {
      const num = filename.split("-")[1] || filename.replace("post", "");
      return (
        placeholderImages.blog[`post${num}`] ||
        placeholderImages.blog.placeholder
      );
    }
  }

  // Default fallback
  return placeholderImages.default;
}

// Placeholder specific images
export const placeholders = {
  doctor: placeholderImages.doctors.placeholder,
  testimonial: placeholderImages.testimonials.placeholder,
  treatment: placeholderImages.treatments.placeholder,
  blog: placeholderImages.blog.placeholder,
  team: placeholderImages.team.placeholder,
  general: placeholderImages.default,
};
