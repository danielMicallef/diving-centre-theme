import { Hero } from "@/components/hero"
import { DivingCourses } from "@/components/diving-courses"
import { Accommodation } from "@/components/accommodation"
import { AdditionalServices } from "@/components/additional-services"
import { Location } from "@/components/location"
import { ContactForm } from "@/components/contact-form"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <DivingCourses />
      <Accommodation />
      <AdditionalServices />
      <Location />
      <ContactForm />
      <Footer />
    </main>
  )
}
