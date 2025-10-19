import { PropertyProps } from "@/interfaces";

export const PROPERTYLISTINGSAMPLE = [
  {
    name: "Modern Apartment",
    rating: 4.8,
    address: { city: "Cape Town", country: "South Africa" },
    image: "/images/apartment1.jpg",
    description: "A beautiful modern apartment near the beach.",
    category: ["WiFi", "Kitchen", "Air conditioning", "Washer"],
    price: 120,
    reviews: [
      {
        name: "Jane Doe",
        avatar: "/images/avatar1.jpg",
        rating: 5,
        comment: "Amazing stay! Highly recommend.",
      },
      {
        name: "John Smith",
        avatar: "/images/avatar2.jpg",
        rating: 4,
        comment: "Great location and clean rooms.",
      },
    ],
  },
];
