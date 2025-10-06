import { notFound } from "next/navigation"
import { AccommodationList } from "@/components/accommodation-list"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

const accommodationDescriptions = {
  "self-catering": {
    title: "Self-Catering Apartments",
    description:
      "The Standard Xlendi apartments are all within 250 meters of the dive shop. We can book one, two or three bedroom apartments which offer our clients comfort and are good value for money. Each apartment has an equipped kitchen, sitting / dining area, bath / shower room and a terrace or balcony. Many of them have beautiful sea views. Linen for the apartments (except beach towels) is supplied and changed weekly. Cleaning is done weekly (or more frequently by arrangement for extra charge). For those who do not like the idea of cooking while on holiday we can arrange meals at one of the hotels or at a restaurant nearby. Breakfast, lunch and/or dinner can be booked through the dive shop. The meals are popular with families and groups of any size because they are convenient and offer good food at reasonable prices. Contact us for more information.",
  },
  hotels: {
    title: "Hotels",
    description:
      "Our partner hotels in Xlendi and across Gozo offer comfortable accommodations with excellent amenities. Each hotel provides daily breakfast, pool access, and convenient locations near the dive center. Perfect for divers who prefer the convenience of hotel services, these properties combine comfort with easy access to diving activities. All hotels are carefully selected to ensure quality standards and diver-friendly facilities.",
  },
  villas: {
    title: "Villas & Farmhouses",
    description:
      "Experience authentic Gozitan living in our selection of traditional farmhouses and luxury villas. These properties are ideal for families and groups seeking privacy and space. Most feature private pools, multiple bedrooms, and outdoor terraces perfect for relaxing after a day of diving. The traditional stone architecture and modern amenities create a unique blend of comfort and character. Located throughout Gozo, these properties offer a true taste of Mediterranean island life.",
  },
}

export default async function AccommodationPage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params
  const accommodationType = accommodationDescriptions[type as keyof typeof accommodationDescriptions]

  if (!accommodationType) {
    notFound()
  }

  return (
    <main className="min-h-screen">
      {/* Header */}
      <div className="bg-primary text-primary-foreground py-6 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <Link href="/#accommodation">
            <Button variant="ghost" className="mb-4 text-primary-foreground hover:bg-primary-foreground/10">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{accommodationType.title}</h1>
        </div>
      </div>

      {/* Description Section */}
      <section className="py-12 px-6 lg:px-12 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <p className="text-lg leading-relaxed text-foreground/90">{accommodationType.description}</p>
        </div>
      </section>

      {/* Accommodation List */}
      <AccommodationList type={type} />

      <Footer />
    </main>
  )
}
