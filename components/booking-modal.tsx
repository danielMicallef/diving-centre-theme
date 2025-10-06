"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { GraduationCap, BookOpen, Compass } from "lucide-react"
import Link from "next/link"

const courseCategories = [
  {
    icon: GraduationCap,
    title: "Beginner Courses",
    description: "Start your diving journey with our comprehensive beginner programs.",
    category: "beginner",
  },
  {
    icon: BookOpen,
    title: "Advanced Courses",
    description: "Take your skills to the next level with specialized training.",
    category: "advanced",
  },
  {
    icon: Compass,
    title: "Guided Diving",
    description: "Explore the best dive sites in Gozo with our experienced guides.",
    category: "guided",
  },
]

interface BookingModalProps {
  children: React.ReactNode
}

export function BookingModal({ children }: BookingModalProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[650px]">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold">Book a Course</DialogTitle>
          <DialogDescription>
            Select a category to see the available courses and start your booking process.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-4">
          {courseCategories.map((course) => {
            const Icon = course.icon
            return (
              <div
                key={course.category}
                className="p-4 border rounded-lg hover:shadow-lg transition-shadow flex flex-col items-center text-center"
              >
                <Icon className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">{course.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 flex-grow">{course.description}</p>
                <Button asChild className="w-full mt-auto">
                  <Link href={`/courses/${course.category}`}>View Courses</Link>
                </Button>
              </div>
            )
          })}
        </div>
      </DialogContent>
    </Dialog>
  )
}
