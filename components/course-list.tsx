"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Euro, Check } from "lucide-react"
import type { CourseCategory, Course } from "@/lib/courses-data"
import { BookingFormDialog } from "@/components/booking-form-dialog"

interface CourseListProps {
  category: CourseCategory
}

export function CourseList({ category }: CourseListProps) {
  const [selectedCourse, setSelectedCourse] = useState<Course>(category.courses[0])
  const [showBooking, setShowBooking] = useState(false)

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid lg:grid-cols-[300px_1fr] gap-8">
        {/* Left Sidebar - Course List */}
        <div className="space-y-2">
          <h2 className="text-lg font-semibold mb-4 px-3">Available Courses</h2>
          {category.courses.map((course) => (
            <button
              key={course.id}
              onClick={() => setSelectedCourse(course)}
              className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                selectedCourse.id === course.id ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-muted/80"
              }`}
            >
              <div className="font-medium">{course.name}</div>
              <div className="text-sm opacity-90 mt-1">€{course.price}</div>
            </button>
          ))}
        </div>

        {/* Right Panel - Course Details */}
        <div>
          <Card className="overflow-hidden">
            {/* Course Image */}
            <div className="relative h-80 overflow-hidden">
              <img
                src={selectedCourse.image || "/placeholder.svg"}
                alt={selectedCourse.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4">
                <Badge className="bg-accent text-accent-foreground text-lg px-4 py-2">€{selectedCourse.price}</Badge>
              </div>
            </div>

            <CardHeader>
              <CardTitle className="text-3xl">{selectedCourse.name}</CardTitle>
              <CardDescription className="flex items-center gap-4 text-base">
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {selectedCourse.duration}
                </span>
                <span className="flex items-center gap-1">
                  <Euro className="h-4 w-4" />
                  {selectedCourse.price}
                </span>
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Description */}
              <div>
                <h3 className="font-semibold text-lg mb-2">About This Course</h3>
                <p className="text-muted-foreground leading-relaxed">{selectedCourse.description}</p>
              </div>

              {/* Highlights */}
              <div>
                <h3 className="font-semibold text-lg mb-3">Course Highlights</h3>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {selectedCourse.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                      <span className="text-sm">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Requirements */}
              {selectedCourse.requirements && selectedCourse.requirements.length > 0 && (
                <div>
                  <h3 className="font-semibold text-lg mb-3">Requirements</h3>
                  <ul className="space-y-2">
                    {selectedCourse.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <div className="h-1.5 w-1.5 rounded-full bg-muted-foreground shrink-0 mt-2" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Included */}
              <div>
                <h3 className="font-semibold text-lg mb-3">What's Included</h3>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {selectedCourse.included.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Book Now Button */}
              <div className="pt-4">
                <Button
                  size="lg"
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                  onClick={() => setShowBooking(true)}
                >
                  Book Now - €{selectedCourse.price}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Booking Dialog */}
      <BookingFormDialog
        open={showBooking}
        onOpenChange={setShowBooking}
        itemType="course"
        itemName={selectedCourse.name}
        itemId={selectedCourse.id}
        categoryId={category.id}
        price={selectedCourse.price}
      />
    </div>
  )
}
