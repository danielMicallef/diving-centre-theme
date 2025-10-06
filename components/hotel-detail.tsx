"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, MapPin, Wifi, Utensils, Waves, Car, AirVent, Users, Bed, Images } from "lucide-react"
import type { Accommodation } from "@/lib/accommodation-data"
import { RequestBookingDialog } from "@/components/request-booking-dialog"
import { ImageGalleryModal } from "@/components/image-gallery-modal"

interface HotelDetailProps {
  accommodation: Accommodation
}

const amenityIcons: Record<string, any> = {
  wifi: Wifi,
  kitchen: Utensils,
  "sea-view": Waves,
  parking: Car,
  "air-conditioning": AirVent,
}

export function HotelDetail({ accommodation }: HotelDetailProps) {
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null)
  const [showImageGallery, setShowImageGallery] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <Button variant="ghost" asChild className="mb-4">
            <Link href={`/accommodation/${accommodation.type}`}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Hotels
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

            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>About This Hotel</CardTitle>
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
                <CardTitle>Hotel Amenities</CardTitle>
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

            {/* Available Rooms */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold">Available Rooms</h2>
              {accommodation.rooms && accommodation.rooms.length > 0 ? (
                <div className="space-y-4">
                  {accommodation.rooms.map((room) => (
                    <Card key={room.id} className="overflow-hidden">
                      <div className="md:flex">
                        <div className="md:w-1/3 h-48 md:h-auto">
                          <img
                            src={room.photos[0] || "/placeholder.svg"}
                            alt={room.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="md:w-2/3">
                          <CardHeader>
                            <CardTitle className="text-xl">{room.name}</CardTitle>
                            <CardDescription>{room.description}</CardDescription>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div className="flex items-center gap-4 text-sm">
                              <div className="flex items-center gap-1.5">
                                <Bed className="h-4 w-4 text-muted-foreground" />
                                <span>{room.beds} Bed</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <Users className="h-4 w-4 text-muted-foreground" />
                                <span>Max {room.maxOccupancy} guests</span>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                              {room.amenities.map((amenity) => (
                                <Badge key={amenity} variant="secondary" className="text-xs">
                                  {amenity.replace("-", " ")}
                                </Badge>
                              ))}
                            </div>

                            <div className="flex items-end justify-between pt-4 border-t">
                              <div>
                                <p className="text-sm text-muted-foreground">From</p>
                                <p className="text-2xl font-bold">€{room.pricePerNight}</p>
                                <p className="text-xs text-muted-foreground">per night</p>
                              </div>
                              <Button
                                onClick={() => setSelectedRoom(room.id)}
                                className="bg-primary text-primary-foreground hover:bg-primary/90"
                              >
                                Request to Book
                              </Button>
                            </div>
                          </CardContent>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="py-8 text-center text-muted-foreground">
                    No room information available. Please contact us for details.
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Right Column - Booking Info */}
          <div className="lg:sticky lg:top-4 lg:self-start space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Need Help?</CardTitle>
                <CardDescription>Contact us for availability and special requests</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-sm">
                  <p className="flex justify-between">
                    <span className="text-muted-foreground">Phone:</span>
                    <span className="font-medium">+356 2155 6000</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-muted-foreground">Email:</span>
                    <span className="font-medium">info@xlendidiving.com</span>
                  </p>
                </div>
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <Link href="/#contact">Contact Us</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Request Booking Dialog */}
      <RequestBookingDialog
        open={!!selectedRoom}
        onOpenChange={(open) => !open && setSelectedRoom(null)}
        accommodation={accommodation}
        roomId={selectedRoom}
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
