import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bed, Bath, MapPin, Wifi, Utensils, Waves, Car, AirVent } from "lucide-react"
import type { Accommodation } from "@/lib/accommodation-data"
import Link from "next/link"

interface AccommodationCardProps {
  accommodation: Accommodation
}

const amenityIcons: Record<string, any> = {
  wifi: Wifi,
  kitchen: Utensils,
  "sea-view": Waves,
  parking: Car,
  "air-conditioning": AirVent,
}

export function AccommodationCard({ accommodation }: AccommodationCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-xl transition-shadow">
      {/* Image Gallery */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={accommodation.photos[0] || "/placeholder.svg"}
          alt={accommodation.name}
          className="w-full h-full object-cover"
        />
        {accommodation.featured && (
          <Badge className="absolute top-4 right-4 bg-secondary text-secondary-foreground">Featured</Badge>
        )}
      </div>

      <CardHeader>
        <CardTitle className="text-xl">{accommodation.name}</CardTitle>
        <CardDescription className="flex items-center gap-1 text-sm">
          <MapPin className="h-3.5 w-3.5" />
          {accommodation.location}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Beds & Bathrooms */}
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1.5">
            <Bed className="h-4 w-4 text-muted-foreground" />
            <span>
              {accommodation.beds} {accommodation.beds === 1 ? "Bed" : "Beds"}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="h-4 w-4 text-muted-foreground" />
            <span>
              {accommodation.bathrooms} {accommodation.bathrooms === 1 ? "Bath" : "Baths"}
            </span>
          </div>
        </div>

        {/* Amenities */}
        <div className="flex flex-wrap gap-2">
          {accommodation.amenities.slice(0, 5).map((amenity) => {
            const Icon = amenityIcons[amenity] || Wifi
            return (
              <div
                key={amenity}
                className="flex items-center gap-1 text-xs bg-muted px-2 py-1 rounded-md"
                title={amenity.replace("-", " ")}
              >
                <Icon className="h-3 w-3" />
                <span className="capitalize">{amenity.replace("-", " ")}</span>
              </div>
            )
          })}
        </div>

        {/* Price */}
        {accommodation.pricePerNight && (
          <div className="pt-2 border-t">
            <p className="text-sm text-muted-foreground">From</p>
            <p className="text-2xl font-bold">€{accommodation.pricePerNight}</p>
            <p className="text-xs text-muted-foreground">per night</p>
          </div>
        )}

        {/* CTA Button */}
        <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
          <Link href={`/accommodation/${accommodation.type}/${accommodation.id}`}>View Details</Link>
        </Button>
      </CardContent>
    </Card>
  )
}
