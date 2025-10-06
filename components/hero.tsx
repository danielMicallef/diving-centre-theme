import { Button } from "@/components/ui/button"
import { Waves, Menu } from "lucide-react"
import Link from "next/link"
import { BookingModal } from "./booking-modal"

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-50 px-6 py-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-white">
            <Waves className="h-8 w-8" />
            <span className="text-2xl font-bold">Xlendi Dive Centre</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="#courses" className="text-white hover:text-accent transition-colors">
              Courses
            </Link>
            <Link href="#accommodation" className="text-white hover:text-accent transition-colors">
              Accommodation
            </Link>
            <Link href="#services" className="text-white hover:text-accent transition-colors">
              Services
            </Link>
            <Link href="#location" className="text-white hover:text-accent transition-colors">
              Location
            </Link>
            <Link href="#contact">
              <Button variant="secondary" className="bg-accent text-accent-foreground hover:bg-accent/90">
                Contact Us
              </Button>
            </Link>
          </div>
          <button className="md:hidden text-white">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative flex-1 flex items-center justify-center">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('/underwater-diving-scene-with-coral-reef-and-clear-.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/40 to-primary/80" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 text-balance">
            Discover the Depths of Xlendi Bay
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 text-pretty leading-relaxed">
            Experience world-class diving in the crystal-clear waters of Gozo. From beginner courses to guided
            adventures, your underwater journey starts here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8">
              <Link href="#courses">Explore Courses</Link>
            </Button>
            <BookingModal>
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 text-white border-white hover:bg-white/20 text-lg px-8"
              >
                Book Now
              </Button>
            </BookingModal>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white rounded-full" />
        </div>
      </div>
    </section>
  )
}
