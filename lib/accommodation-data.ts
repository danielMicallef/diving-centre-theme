export interface Accommodation {
  id: string
  name: string
  type: "self-catering" | "hotels" | "villas"
  location: string
  beds: number
  bathrooms: number
  amenities: string[]
  photos: string[]
  pricePerNight?: number
  featured?: boolean
  description?: string
  fullDescription?: string
  rooms?: HotelRoom[]
}

export interface HotelRoom {
  id: string
  name: string
  description: string
  beds: number
  maxOccupancy: number
  amenities: string[]
  pricePerNight: number
  photos: string[]
}

// Mock data - This will be replaced with API calls
const accommodationsData: Accommodation[] = [
  // Self-Catering Apartments
  {
    id: "sc-1",
    name: "Xlendi Bay Apartment",
    type: "self-catering",
    location: "Xlendi Bay, 150m from dive shop",
    beds: 2,
    bathrooms: 1,
    amenities: ["wifi", "kitchen", "sea-view", "air-conditioning", "balcony"],
    photos: ["/modern-apartment-xlendi-gozo-sea-view.jpg"],
    pricePerNight: 85,
    featured: true,
    fullDescription:
      "Beautiful modern apartment with stunning sea views overlooking Xlendi Bay. Features a fully equipped kitchen, comfortable living area, and a private balcony perfect for enjoying the Mediterranean sunset. Located just 150 meters from our dive shop, making it ideal for diving enthusiasts.",
  },
  {
    id: "sc-2",
    name: "Sunset View Studio",
    type: "self-catering",
    location: "Xlendi, 200m from dive shop",
    beds: 1,
    bathrooms: 1,
    amenities: ["wifi", "kitchen", "sea-view", "air-conditioning"],
    photos: ["/cozy-studio-apartment-gozo.jpg"],
    pricePerNight: 65,
    fullDescription:
      "Cozy studio apartment perfect for solo travelers or couples. Enjoy beautiful sunset views from your window and easy access to the dive center.",
  },
  {
    id: "sc-3",
    name: "Family Apartment Xlendi",
    type: "self-catering",
    location: "Xlendi Village, 250m from dive shop",
    beds: 3,
    bathrooms: 2,
    amenities: ["wifi", "kitchen", "balcony", "air-conditioning", "parking"],
    photos: ["/spacious-family-apartment-gozo.jpg"],
    pricePerNight: 120,
    fullDescription:
      "Spacious family apartment with three bedrooms and two bathrooms. Perfect for families or groups, with a large balcony and free parking.",
  },
  {
    id: "sc-4",
    name: "Harbour View Apartment",
    type: "self-catering",
    location: "Xlendi Harbour, 180m from dive shop",
    beds: 2,
    bathrooms: 1,
    amenities: ["wifi", "kitchen", "sea-view", "air-conditioning", "terrace"],
    photos: ["/harbour-view-apartment-gozo.jpg"],
    pricePerNight: 95,
    fullDescription:
      "Charming apartment overlooking the picturesque Xlendi harbour. Features a spacious terrace ideal for al fresco dining and relaxation.",
  },
  {
    id: "sc-5",
    name: "Cliffside Studio",
    type: "self-catering",
    location: "Xlendi Cliffs, 220m from dive shop",
    beds: 1,
    bathrooms: 1,
    amenities: ["wifi", "kitchen", "sea-view", "air-conditioning"],
    photos: ["/cliffside-studio-gozo-mediterranean.jpg"],
    pricePerNight: 70,
    fullDescription:
      "Intimate studio perched on the cliffs with breathtaking Mediterranean views. Perfect for couples seeking a romantic getaway.",
  },
  {
    id: "sc-6",
    name: "Deluxe Two Bedroom",
    type: "self-catering",
    location: "Xlendi Bay, 160m from dive shop",
    beds: 2,
    bathrooms: 2,
    amenities: ["wifi", "kitchen", "sea-view", "air-conditioning", "balcony", "parking"],
    photos: ["/deluxe-apartment-gozo-sea-view.jpg"],
    pricePerNight: 110,
    featured: true,
    fullDescription:
      "Luxurious two-bedroom apartment with two bathrooms, modern amenities, and spectacular sea views. Includes private parking and a large balcony.",
  },

  // Hotels
  {
    id: "h-1",
    name: "St. Patrick's Hotel",
    type: "hotels",
    location: "Xlendi Bay",
    beds: 2,
    bathrooms: 1,
    amenities: ["wifi", "breakfast-included", "pool", "sea-view", "air-conditioning"],
    photos: ["/boutique-hotel-xlendi-gozo-pool.jpg"],
    pricePerNight: 95,
    featured: true,
    fullDescription:
      "Charming boutique hotel located right on Xlendi Bay. Enjoy complimentary breakfast, access to our swimming pool, and stunning sea views from select rooms.",
    rooms: [
      {
        id: "h-1-standard",
        name: "Standard Room",
        description: "Comfortable room with modern amenities and garden view",
        beds: 1,
        maxOccupancy: 2,
        amenities: ["wifi", "air-conditioning", "breakfast-included"],
        pricePerNight: 85,
        photos: ["/boutique-hotel-xlendi-gozo-pool.jpg"],
      },
      {
        id: "h-1-seaview",
        name: "Sea View Room",
        description: "Spacious room with private balcony and stunning sea views",
        beds: 1,
        maxOccupancy: 2,
        amenities: ["wifi", "air-conditioning", "breakfast-included", "balcony", "sea-view"],
        pricePerNight: 110,
        photos: ["/boutique-hotel-xlendi-gozo-pool.jpg"],
      },
      {
        id: "h-1-suite",
        name: "Junior Suite",
        description: "Luxurious suite with separate living area and panoramic sea views",
        beds: 1,
        maxOccupancy: 3,
        amenities: ["wifi", "air-conditioning", "breakfast-included", "balcony", "sea-view", "minibar"],
        pricePerNight: 145,
        photos: ["/boutique-hotel-xlendi-gozo-pool.jpg"],
      },
    ],
  },
  {
    id: "h-2",
    name: "Grand Hotel",
    type: "hotels",
    location: "Mgarr, Gozo",
    beds: 2,
    bathrooms: 1,
    amenities: ["wifi", "breakfast-included", "pool", "spa", "air-conditioning", "restaurant"],
    photos: ["/grand-hotel-gozo-luxury.jpg"],
    pricePerNight: 130,
    fullDescription:
      "Elegant grand hotel offering luxury accommodations with spa facilities, fine dining restaurant, and beautiful pool area.",
    rooms: [
      {
        id: "h-2-classic",
        name: "Classic Room",
        description: "Elegant room with classic decor and modern comforts",
        beds: 1,
        maxOccupancy: 2,
        amenities: ["wifi", "air-conditioning", "breakfast-included"],
        pricePerNight: 120,
        photos: ["/grand-hotel-gozo-luxury.jpg"],
      },
      {
        id: "h-2-deluxe",
        name: "Deluxe Room",
        description: "Spacious deluxe room with premium amenities",
        beds: 1,
        maxOccupancy: 2,
        amenities: ["wifi", "air-conditioning", "breakfast-included", "minibar", "balcony"],
        pricePerNight: 150,
        photos: ["/grand-hotel-gozo-luxury.jpg"],
      },
    ],
  },
  {
    id: "h-3",
    name: "Xlendi Resort & Spa",
    type: "hotels",
    location: "Xlendi Promenade",
    beds: 2,
    bathrooms: 1,
    amenities: ["wifi", "breakfast-included", "pool", "spa", "sea-view", "air-conditioning", "gym"],
    photos: ["/resort-spa-gozo-mediterranean.jpg"],
    pricePerNight: 145,
    featured: true,
    fullDescription:
      "Premium resort and spa offering world-class facilities including spa treatments, fitness center, and multiple dining options.",
    rooms: [
      {
        id: "h-3-standard",
        name: "Standard Room",
        description: "Modern room with resort amenities",
        beds: 1,
        maxOccupancy: 2,
        amenities: ["wifi", "air-conditioning", "breakfast-included"],
        pricePerNight: 135,
        photos: ["/resort-spa-gozo-mediterranean.jpg"],
      },
      {
        id: "h-3-premium",
        name: "Premium Sea View",
        description: "Premium room with stunning sea views and spa access",
        beds: 1,
        maxOccupancy: 2,
        amenities: ["wifi", "air-conditioning", "breakfast-included", "sea-view", "balcony", "spa-access"],
        pricePerNight: 165,
        photos: ["/resort-spa-gozo-mediterranean.jpg"],
      },
    ],
  },
  {
    id: "h-4",
    name: "Cornucopia Hotel",
    type: "hotels",
    location: "Xaghra, Gozo",
    beds: 2,
    bathrooms: 1,
    amenities: ["wifi", "breakfast-included", "pool", "air-conditioning", "restaurant"],
    photos: ["/boutique-hotel-gozo-traditional.jpg"],
    pricePerNight: 105,
    fullDescription:
      "Boutique hotel with traditional Gozitan charm and modern comforts. Features a lovely pool area and on-site restaurant.",
    rooms: [
      {
        id: "h-4-standard",
        name: "Standard Room",
        description: "Comfortable room with traditional decor",
        beds: 1,
        maxOccupancy: 2,
        amenities: ["wifi", "air-conditioning", "breakfast-included"],
        pricePerNight: 95,
        photos: ["/boutique-hotel-gozo-traditional.jpg"],
      },
    ],
  },
  {
    id: "h-5",
    name: "Kempinski Hotel",
    type: "hotels",
    location: "San Lawrenz, Gozo",
    beds: 2,
    bathrooms: 1,
    amenities: ["wifi", "breakfast-included", "pool", "spa", "air-conditioning", "restaurant", "gym"],
    photos: ["/luxury-hotel-gozo-five-star.jpg"],
    pricePerNight: 180,
    fullDescription:
      "Five-star luxury hotel offering exceptional service, world-class spa, gourmet dining, and pristine facilities.",
    rooms: [
      {
        id: "h-5-deluxe",
        name: "Deluxe Room",
        description: "Luxurious room with premium amenities",
        beds: 1,
        maxOccupancy: 2,
        amenities: ["wifi", "air-conditioning", "breakfast-included", "minibar"],
        pricePerNight: 170,
        photos: ["/luxury-hotel-gozo-five-star.jpg"],
      },
      {
        id: "h-5-suite",
        name: "Executive Suite",
        description: "Spacious suite with separate living area and premium facilities",
        beds: 1,
        maxOccupancy: 3,
        amenities: ["wifi", "air-conditioning", "breakfast-included", "minibar", "balcony", "spa-access"],
        pricePerNight: 220,
        photos: ["/luxury-hotel-gozo-five-star.jpg"],
      },
    ],
  },
  {
    id: "h-6",
    name: "Downtown Hotel",
    type: "hotels",
    location: "Victoria, Gozo",
    beds: 2,
    bathrooms: 1,
    amenities: ["wifi", "breakfast-included", "air-conditioning", "restaurant"],
    photos: ["/city-hotel-gozo-victoria.jpg"],
    pricePerNight: 85,
    fullDescription:
      "Centrally located hotel in Victoria, perfect for exploring Gozo's capital. Features comfortable rooms and on-site dining.",
    rooms: [
      {
        id: "h-6-standard",
        name: "Standard Room",
        description: "Comfortable city room with modern amenities",
        beds: 1,
        maxOccupancy: 2,
        amenities: ["wifi", "air-conditioning", "breakfast-included"],
        pricePerNight: 75,
        photos: ["/city-hotel-gozo-victoria.jpg"],
      },
    ],
  },

  // Villas & Farmhouses
  {
    id: "v-1",
    name: "Traditional Farmhouse",
    type: "villas",
    location: "Gharb, Gozo",
    beds: 4,
    bathrooms: 3,
    amenities: ["wifi", "kitchen", "pool", "air-conditioning", "parking", "bbq"],
    photos: ["/traditional-gozo-farmhouse-stone-pool.jpg"],
    pricePerNight: 250,
    featured: true,
    fullDescription:
      "Authentic Gozitan farmhouse beautifully restored with traditional stone features. Includes private pool, BBQ area, and spacious outdoor terraces perfect for families or groups.",
  },
  {
    id: "v-2",
    name: "Luxury Villa with Pool",
    type: "villas",
    location: "Xaghra, Gozo",
    beds: 5,
    bathrooms: 4,
    amenities: ["wifi", "kitchen", "pool", "sea-view", "air-conditioning", "parking", "bbq", "terrace"],
    photos: ["/luxury-villa-gozo-private-pool.jpg"],
    pricePerNight: 320,
    featured: true,
    fullDescription:
      "Stunning luxury villa with private pool and panoramic sea views. Features five bedrooms, modern kitchen, multiple terraces, and premium amenities throughout.",
  },
  {
    id: "v-3",
    name: "Countryside Farmhouse",
    type: "villas",
    location: "Sannat, Gozo",
    beds: 3,
    bathrooms: 2,
    amenities: ["wifi", "kitchen", "pool", "air-conditioning", "parking", "garden"],
    photos: ["/countryside-farmhouse-gozo-rustic.jpg"],
    pricePerNight: 200,
    fullDescription:
      "Charming countryside farmhouse surrounded by peaceful gardens. Perfect for those seeking tranquility while still being close to diving sites.",
  },
  {
    id: "v-4",
    name: "Seaview Villa",
    type: "villas",
    location: "Xlendi Heights",
    beds: 4,
    bathrooms: 3,
    amenities: ["wifi", "kitchen", "pool", "sea-view", "air-conditioning", "parking", "bbq", "terrace"],
    photos: ["/placeholder.svg?height=400&width=600"],
    pricePerNight: 280,
    fullDescription:
      "Modern villa perched on Xlendi Heights with spectacular sea views. Features private pool, outdoor dining area, and contemporary interiors.",
  },
  {
    id: "v-5",
    name: "Restored Farmhouse",
    type: "villas",
    location: "Kercem, Gozo",
    beds: 3,
    bathrooms: 2,
    amenities: ["wifi", "kitchen", "pool", "air-conditioning", "parking", "garden", "bbq"],
    photos: ["/placeholder.svg?height=400&width=600"],
    pricePerNight: 220,
    fullDescription:
      "Beautifully restored traditional farmhouse with modern comforts. Includes lush gardens, private pool, and authentic Gozitan character.",
  },
  {
    id: "v-6",
    name: "Modern Villa Retreat",
    type: "villas",
    location: "Marsalforn, Gozo",
    beds: 4,
    bathrooms: 3,
    amenities: ["wifi", "kitchen", "pool", "sea-view", "air-conditioning", "parking", "bbq", "terrace", "gym"],
    photos: ["/placeholder.svg?height=400&width=600"],
    pricePerNight: 300,
    fullDescription:
      "Contemporary villa with luxury amenities including private gym, infinity pool, and stunning coastal views. Perfect for discerning guests.",
  },
]

export function getAccommodationsByType(type: string): Accommodation[] {
  return accommodationsData.filter((acc) => acc.type === type)
}

export function getAllAccommodations(): Accommodation[] {
  return accommodationsData
}

export function getAccommodationById(id: string): Accommodation | undefined {
  return accommodationsData.find((acc) => acc.id === id)
}
