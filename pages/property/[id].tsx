import { PROPERTYLISTINGSAMPLE } from "@/constants/index";
import { useRouter } from "next/router";
import PropertyDetail from "@/components/property/PropertyDetail";
import BookingSection from "@/components/property/BookingSection";
import ReviewSection from "@/components/property/ReviewSection";

export default function PropertyPage() {
  const router = useRouter();
  const { id } = router.query;
  const property = PROPERTYLISTINGSAMPLE.find((item) => item.name === id);

  if (!property) return <p className="text-center mt-10 text-red-500">Property not found</p>;

  return (
    <div className="container mx-auto p-6">
      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left section (Property details + reviews) */}
        <div className="lg:col-span-2">
          <PropertyDetail property={property} />
          <ReviewSection reviews={property.reviews} />
        </div>

        {/* Right section (Booking card) */}
        <div>
          <BookingSection price={property.price} />
        </div>
      </div>
    </div>
  );
}
