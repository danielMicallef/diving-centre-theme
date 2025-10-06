import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Home, Building2, Castle } from "lucide-react"
import Link from "next/link"

const accommodations = [
  {
    icon: Home,
    title: "Self-Catering Apartments",
    description: "Comfortable apartments with full kitchen facilities, perfect for independent travelers.",
    features: ["Fully Equipped Kitchen", "Living Area", "Private Balcony", "Weekly Cleaning"],
    image: "/modern-self-catering-apartment-gozo-mediterranean.jpg",
    link: "/accommodation/self-catering",
  },
  {
    icon: Building2,
    title: "Hotels",
    description: "Partner hotels offering comfortable rooms with breakfast and amenities.",
    features: ["Daily Breakfast", "Pool Access", "Room Service", "Central Location"],
    image: "/boutique-hotel-gozo-mediterranean-sea-view.jpg",
    link: "/accommodation/hotels",
  },
  {
    icon: Castle,
    title: "Villas & Farmhouses",
    description: "Traditional Gozitan farmhouses and luxury villas for groups and families.",
    features: ["Private Pool", "Multiple Bedrooms", "Outdoor Terrace", "Authentic Character"],
    image: "/traditional-gozo-farmhouse-villa-with-pool.jpg",
    link: "/accommodation/villas",
  },
]

export function Accommodation() {
  return (
    <section id="accommodation" className="py-20 lg:py-32 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Accommodation Options</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Make your diving holiday complete with our carefully selected accommodation partners in Xlendi and across
            Gozo.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {accommodations.map((accommodation, index) => {
            const Icon = accommodation.icon
            return (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={accommodation.image || "/placeholder.svg"}
                    alt={accommodation.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <Icon className="h-10 w-10 text-white" />
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl">{accommodation.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">{accommodation.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {accommodation.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href={accommodation.link}>
                    <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                      View Options
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
