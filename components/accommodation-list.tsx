import { AccommodationCard } from "@/components/accommodation-card"
import { getAccommodationsByType } from "@/lib/accommodation-data"

interface AccommodationListProps {
  type: string
}

export function AccommodationList({ type }: AccommodationListProps) {
  const accommodations = getAccommodationsByType(type)

  return (
    <section className="py-16 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">Available Options</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {accommodations.map((accommodation) => (
            <AccommodationCard key={accommodation.id} accommodation={accommodation} />
          ))}
        </div>
      </div>
    </section>
  )
}
