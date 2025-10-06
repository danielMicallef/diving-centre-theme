import { notFound } from "next/navigation"
import { getAccommodationById } from "@/lib/accommodation-data"
import { HotelDetail } from "@/components/hotel-detail"
import { ApartmentVillaDetail } from "@/components/apartment-villa-detail"

interface AccommodationDetailPageProps {
  params: {
    type: string
    id: string
  }
}

export default function AccommodationDetailPage({ params }: AccommodationDetailPageProps) {
  const accommodation = getAccommodationById(params.id)

  if (!accommodation) {
    notFound()
  }

  // Render different components based on accommodation type
  if (accommodation.type === "hotels") {
    return <HotelDetail accommodation={accommodation} />
  }

  // For self-catering and villas
  return <ApartmentVillaDetail accommodation={accommodation} />
}
