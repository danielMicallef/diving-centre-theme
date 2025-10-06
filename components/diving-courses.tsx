import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { GraduationCap, BookOpen, Compass } from "lucide-react"
import Link from "next/link"

const courses = [
  {
    icon: GraduationCap,
    title: "Beginner Courses",
    description: "Start your diving journey with our comprehensive beginner programs. No experience necessary.",
    features: ["PADI Open Water", "Discover Scuba Diving", "Pool Training", "Theory Sessions"],
    image: "/beginner-scuba-diving-lesson-in-pool.jpg",
    category: "beginner",
  },
  {
    icon: BookOpen,
    title: "Advanced Courses",
    description: "Take your skills to the next level with specialized training and certifications.",
    features: ["Advanced Open Water", "Rescue Diver", "Specialty Courses", "Divemaster Training"],
    image: "/advanced-scuba-diving-training-underwater.jpg",
    category: "advanced",
  },
  {
    icon: Compass,
    title: "Guided Diving",
    description: "Explore the best dive sites in Gozo with our experienced dive guides.",
    features: ["Local Dive Sites", "Wreck Diving", "Cave Diving", "Night Dives"],
    image: "/guided-scuba-diving-group-underwater-gozo.jpg",
    category: "guided",
  },
]

export function DivingCourses() {
  return (
    <section id="courses" className="py-20 lg:py-32 px-6 lg:px-12 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Diving Courses & Experiences</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Whether you're taking your first breath underwater or seeking advanced certifications, we have the perfect
            program for you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => {
            const Icon = course.icon
            return (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={course.image || "/placeholder.svg"}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <Icon className="h-10 w-10 text-white" />
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl">{course.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">{course.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {course.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="w-full bg-transparent" variant="outline">
                    <Link href={`/courses/${course.category}`}>Learn More</Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
