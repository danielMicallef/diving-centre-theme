"use server"

import { stripe } from "@/lib/stripe"
import { getAccommodationById } from "@/lib/accommodation-data"
import { getCourse } from "@/lib/courses-data"

export async function startCheckoutSession(
  itemId: string,
  bookingType: "accommodation" | "course",
  categoryId?: string,
) {
  let name: string
  let description: string
  let amount: number

  if (bookingType === "accommodation") {
    const accommodation = getAccommodationById(itemId)
    if (!accommodation) {
      throw new Error(`Accommodation with id "${itemId}" not found`)
    }
    name = accommodation.name
    description = `${accommodation.type} in ${accommodation.location}`
    amount = (accommodation.pricePerNight || 0) * 100 // Convert to cents
  } else {
    // Course booking
    if (!categoryId) {
      throw new Error("Category ID is required for course bookings")
    }
    const course = getCourse(categoryId, itemId)
    if (!course) {
      throw new Error(`Course with id "${itemId}" not found`)
    }
    name = course.name
    description = `${course.duration} diving course`
    amount = course.price * 100 // Convert to cents
  }

  // Create Checkout Sessions
  const session = await stripe.checkout.sessions.create({
    ui_mode: "embedded",
    redirect_on_completion: "never",
    line_items: [
      {
        price_data: {
          currency: "eur",
          product_data: {
            name,
            description,
          },
          unit_amount: amount,
        },
        quantity: 1,
      },
    ],
    mode: "payment",
  })

  return session.client_secret!
}
