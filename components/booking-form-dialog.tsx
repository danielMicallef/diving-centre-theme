"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { format } from "date-fns"
import type { Accommodation } from "@/lib/accommodation-data"
import Checkout from "@/components/checkout"

interface BookingFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  // For accommodation bookings
  accommodation?: Accommodation
  selectedDates?: {
    from: Date | undefined
    to: Date | undefined
  }
  // For course bookings
  itemType?: "course"
  itemName?: string
  itemId?: string
  categoryId?: string
  price?: number
}

export function BookingFormDialog({
  open,
  onOpenChange,
  accommodation,
  selectedDates,
  itemType,
  itemName,
  itemId,
  categoryId,
  price,
}: BookingFormDialogProps) {
  const [step, setStep] = useState<"details" | "payment">("details")
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  })

  const isCourseBooking = itemType === "course"
  const bookingName = isCourseBooking ? itemName : accommodation?.name
  const bookingPrice = isCourseBooking
    ? price || 0
    : (() => {
        if (!accommodation || !selectedDates?.from || !selectedDates?.to) return 0
        const nights = Math.ceil((selectedDates.to.getTime() - selectedDates.from.getTime()) / (1000 * 60 * 60 * 24))
        return (accommodation.pricePerNight || 0) * nights
      })()

  const nights =
    !isCourseBooking && selectedDates?.from && selectedDates?.to
      ? Math.ceil((selectedDates.to.getTime() - selectedDates.from.getTime()) / (1000 * 60 * 60 * 24))
      : 0

  const handleDetailsSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStep("payment")
  }

  const handleBack = () => {
    setStep("details")
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{step === "details" ? "Your Details" : "Payment"}</DialogTitle>
          <DialogDescription>
            {step === "details"
              ? "Please provide your contact information"
              : "Complete your booking with secure payment"}
          </DialogDescription>
        </DialogHeader>

        {step === "details" ? (
          <form onSubmit={handleDetailsSubmit} className="space-y-6">
            {/* Booking Summary */}
            <div className="bg-muted p-4 rounded-lg space-y-2">
              <h3 className="font-semibold">{bookingName}</h3>
              <div className="text-sm space-y-1">
                {isCourseBooking ? (
                  <>
                    <p className="flex justify-between">
                      <span className="text-muted-foreground">Course Type:</span>
                      <span>Diving Course</span>
                    </p>
                    <p className="flex justify-between font-bold text-base pt-2 border-t">
                      <span>Total:</span>
                      <span>€{bookingPrice}</span>
                    </p>
                  </>
                ) : (
                  <>
                    <p className="flex justify-between">
                      <span className="text-muted-foreground">Check-in:</span>
                      <span>{selectedDates?.from ? format(selectedDates.from, "PPP") : "-"}</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-muted-foreground">Check-out:</span>
                      <span>{selectedDates?.to ? format(selectedDates.to, "PPP") : "-"}</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-muted-foreground">Nights:</span>
                      <span>{nights}</span>
                    </p>
                    <p className="flex justify-between font-bold text-base pt-2 border-t">
                      <span>Total:</span>
                      <span>€{bookingPrice}</span>
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* Contact Form */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
                Cancel
              </Button>
              <Button type="submit" className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                Continue to Payment
              </Button>
            </div>
          </form>
        ) : (
          <div className="space-y-6">
            {/* Booking Summary */}
            <div className="bg-muted p-4 rounded-lg space-y-2">
              <h3 className="font-semibold">{bookingName}</h3>
              <div className="text-sm space-y-1">
                <p className="flex justify-between">
                  <span className="text-muted-foreground">Guest:</span>
                  <span>
                    {formData.firstName} {formData.lastName}
                  </span>
                </p>
                {!isCourseBooking && selectedDates && (
                  <>
                    <p className="flex justify-between">
                      <span className="text-muted-foreground">Check-in:</span>
                      <span>{selectedDates.from ? format(selectedDates.from, "PPP") : "-"}</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-muted-foreground">Check-out:</span>
                      <span>{selectedDates.to ? format(selectedDates.to, "PPP") : "-"}</span>
                    </p>
                  </>
                )}
                <p className="flex justify-between font-bold text-base pt-2 border-t">
                  <span>Total:</span>
                  <span>€{bookingPrice}</span>
                </p>
              </div>
            </div>

            {/* Stripe Checkout */}
            <Checkout
              productId={accommodation?.id || itemId || ""}
              bookingType={isCourseBooking ? "course" : "accommodation"}
              categoryId={categoryId}
            />

            <Button type="button" variant="outline" onClick={handleBack} className="w-full bg-transparent">
              Back to Details
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
