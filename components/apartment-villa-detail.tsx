"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, MapPin, Wifi, Utensils, Waves, Car, AirVent, Bed, Bath, Images } from "lucide-react"
import type { Accommodation } from "@/lib/accommodation-data"
import { BookingCalendar } from "@/components/booking-calendar"
import { BookingFormDialog } from "@/components/booking-form-dialog"
import { ImageGalleryModal } from "@/components/image-gallery-modal"

interface ApartmentVillaDetailProps {
  accommodation: Accommodation
}

const amenityIcons: Record<string, any> = {
  wifi: Wifi,
  kitchen: Utensils,
  "sea-view": Waves,
  parking: Car,
  "air-conditioning": AirVent,
}

export function ApartmentVillaDetail({ accommodation }: ApartmentVillaDetailProps) {
  const [selectedDates, setSelectedDates] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined,
  })
  const [showBookingForm, setShowBookingForm] = useState(false)
  const [showImageGallery, setShowImageGallery] = useState(false)

  const handleBookNow = () => {
    if (selectedDates.from && selectedDates.to) {
      setShowBookingForm(true)
    }
  }

  const typeName = accommodation.type === "self-catering" ? "Apartments" : "Villas"

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <Button variant="ghost" asChild className="mb-4">
            <Link href={`/accommodation/${accommodation.type}`}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to {typeName}
            </Link>
          </Button>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold text-balance mb-2">{accommodation.name}</h1>
              <p className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                {accommodation.location}
              </p>
            </div>
            {accommodation.featured && <Badge className="bg-secondary text-secondary-foreground">Featured</Badge>}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Images and Description */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <div className="grid gap-4">
              <div
                className="relative h-96 rounded-lg overflow-hidden cursor-pointer group"
                onClick={() => setShowImageGallery(true)}
              >
                <img
                  src={accommodation.photos[0] || "/placeholder.svg"}
                  alt={accommodation.name}
                  className="w-full h-full object-cover transition-transform group-hover:scale-105"
                />
                {accommodation.photos.length > 1 && (
                  <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1.5 rounded-full text-sm font-medium flex items-center gap-1.5">
                    <Images className="h-4 w-4" />
                    {accommodation.photos.length} Photos
                  </div>
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 px-4 py-2 rounded-lg">
                    <p className="text-sm font-medium">View All Photos</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Info */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <Bed className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Bedrooms</p>
                      <p className="font-semibold">{accommodation.beds}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Bath className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Bathrooms</p>
                      <p className="font-semibold">{accommodation.bathrooms}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Distance</p>
                      <p className="font-semibold">{accommodation.location.split(",")[1] || "Xlendi"}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>About This Property</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {accommodation.fullDescription || accommodation.description}
                </p>
              </CardContent>
            </Card>

            {/* Amenities */}
            <Card>
              <CardHeader>
                <CardTitle>Amenities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {accommodation.amenities.map((amenity) => {
                    const Icon = amenityIcons[amenity] || Wifi
                    return (
                      <div key={amenity} className="flex items-center gap-2">
                        <Icon className="h-5 w-5 text-primary" />
                        <span className="capitalize text-sm">{amenity.replace("-", " ")}</span>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Booking */}
          <div className="lg:sticky lg:top-4 lg:self-start space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Book Your Stay</CardTitle>
                <CardDescription>
                  <span className="text-2xl font-bold text-foreground">€{accommodation.pricePerNight}</span>
                  <span className="text-muted-foreground"> / night</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Select Dates</label>
                  <div className="w-full">
                    <BookingCalendar selectedDates={selectedDates} onSelectDates={setSelectedDates} />
                  </div>
                </div>

                {selectedDates.from && selectedDates.to && (
                  <div className="pt-4 border-t space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        €{accommodation.pricePerNight} x{" "}
                        {Math.ceil((selectedDates.to.getTime() - selectedDates.from.getTime()) / (1000 * 60 * 60 * 24))}{" "}
                        nights
                      </span>
                      <span className="font-medium">
                        €
                        {accommodation.pricePerNight! *
                          Math.ceil(
                            (selectedDates.to.getTime() - selectedDates.from.getTime()) / (1000 * 60 * 60 * 24),
                          )}
                      </span>
                    </div>
                    <div className="flex justify-between font-bold text-lg pt-2 border-t">
                      <span>Total</span>
                      <span>
                        €
                        {accommodation.pricePerNight! *
                          Math.ceil(
                            (selectedDates.to.getTime() - selectedDates.from.getTime()) / (1000 * 60 * 60 * 24),
                          )}
                      </span>
                    </div>
                  </div>
                )}

                <Button
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  size="lg"
                  onClick={handleBookNow}
                  disabled={!selectedDates.from || !selectedDates.to}
                >
                  Book Now
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  You won't be charged yet. Complete booking details on the next page.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Questions?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p className="flex justify-between">
                  <span className="text-muted-foreground">Phone:</span>
                  <span className="font-medium">+356 2155 6000</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-muted-foreground">Email:</span>
                  <span className="font-medium">info@xlendidiving.com</span>
                </p>
                <Button variant="outline" className="w-full mt-4 bg-transparent" asChild>
                  <Link href="/#contact">Contact Us</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Booking Form Dialog */}
      <BookingFormDialog
        open={showBookingForm}
        onOpenChange={setShowBookingForm}
        accommodation={accommodation}
        selectedDates={selectedDates}
      />

      {/* Image Gallery Modal */}
      <ImageGalleryModal
        images={accommodation.photos}
        open={showImageGallery}
        onOpenChange={setShowImageGallery}
        title={accommodation.name}
      />
    </div>
  )
}
