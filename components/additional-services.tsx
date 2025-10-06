import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plane, Car } from "lucide-react"

const services = [
  {
    icon: Plane,
    title: "Airport Transfers",
    description: "Hassle-free transfers from Malta International Airport to your accommodation in Gozo.",
    details: ["Meet & Greet Service", "Direct to Accommodation", "Ferry Crossing Included", "Comfortable Vehicles"],
  },
  {
    icon: Car,
    title: "Car Hire",
    description: "Explore Gozo at your own pace with our reliable car rental service.",
    details: ["Wide Range of Vehicles", "Competitive Rates", "Delivery to Accommodation", "Full Insurance Options"],
  },
]

export function AdditionalServices() {
  return (
    <section id="services" className="py-20 lg:py-32 px-6 lg:px-12 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Additional Services</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            We take care of all the details so you can focus on your diving adventure.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card key={index} className="hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="mb-4 inline-flex p-3 rounded-lg bg-secondary/20">
                    <Icon className="h-8 w-8 text-secondary" />
                  </div>
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {service.details.map((detail, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <div className="h-2 w-2 rounded-full bg-secondary flex-shrink-0" />
                        <span className="text-sm">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
