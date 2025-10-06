import { Waves, Facebook, Instagram, Mail, Phone } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Waves className="h-8 w-8" />
              <span className="text-xl font-bold">Xlendi Dive Centre</span>
            </Link>
            <p className="text-primary-foreground/80 text-sm leading-relaxed mb-4">
              Your premier diving destination in Gozo, offering world-class courses, guided dives, and complete holiday
              packages.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-accent transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#courses" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  Diving Courses
                </Link>
              </li>
              <li>
                <Link href="#accommodation" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  Accommodation
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  Additional Services
                </Link>
              </li>
              <li>
                <Link href="#location" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  Location
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Diving Courses</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#courses" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  Beginner Courses
                </Link>
              </li>
              <li>
                <Link href="#courses" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  Advanced Training
                </Link>
              </li>
              <li>
                <Link href="#courses" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  Guided Diving
                </Link>
              </li>
              <li>
                <Link href="#courses" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  Specialty Courses
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-primary-foreground/80">+356 2155 6000</p>
                  <p className="text-primary-foreground/80">+356 9999 8888</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-primary-foreground/80">info@xlendidive.com</p>
                </div>
              </li>
              <li className="text-primary-foreground/80">
                Xlendi Bay
                <br />
                Gozo, Malta
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
            <p>&copy; {new Date().getFullYear()} Xlendi Dive Centre. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-accent transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-accent transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
