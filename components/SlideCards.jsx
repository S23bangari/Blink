import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

export function AnimatedTestimonialsDemo() {
  const testimonials = [
    {
      quote:
        "Japan is a beautiful country with a rich culture and history. From the bustling streets of Tokyo to the serene temples of Kyoto, every corner offers a unique experience.",
      name: "Japan",
      designation: "The Land of the Rising Sun",
      src: "/location/japan.jpg",
    },
    {
      quote:
        "Spain offers a vibrant mix of culture, history, and stunning landscapes. From the architectural wonders of Barcelona to the historic streets of Madrid, it's a destination that captivates every traveler.",
      name: "Spain",
      designation: "A Journey Through Time and Culture",
      src: "/location/spain.jpg",
    },
    {
      quote:
        "France is a country that seamlessly blends romance, art, and history. Whether you're exploring the charming streets of Paris or the picturesque countryside of Provence, France promises an unforgettable experience.",
      name: "France",
      designation: "A Timeless Destination of Art and Elegance",
      src: "/location/france.jpg",
    },
    {
      quote:
        "Australia is a land of diverse landscapes and vibrant cultures. From the iconic Sydney Opera House to the breathtaking Great Barrier Reef, Australia offers endless adventures for every traveler.",
      name: "Australia",
      designation: "Exceptional Quality and Service",
      src: "/location/australia.jpg",
    },
    {
      quote:
        "Bali is a tropical paradise known for its stunning beaches, vibrant culture, and lush landscapes. Whether you're surfing in Kuta or exploring the rice terraces in Ubud, Bali offers a unique blend of relaxation and adventure.",
      name: "Bali",
      designation: "A Tropical Paradise of Culture and Nature",
      src: "/location/bali.jpg",
    },
  ];
  return <AnimatedTestimonials testimonials={testimonials} />;
}
