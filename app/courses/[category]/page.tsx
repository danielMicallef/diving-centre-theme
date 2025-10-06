import { notFound } from "next/navigation"
import { getCourseCategory } from "@/lib/courses-data"
import { CourseList } from "@/components/course-list"
import { Waves } from "lucide-react"
import Link from "next/link"

interface CoursePageProps {
  params: {
    category: string
  }
}

export default function CoursePage({ params }: CoursePageProps) {
  const category = getCourseCategory(params.category)

  if (!category) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Waves className="h-6 w-6" />
            <span className="text-xl font-bold">Xlendi Dive Centre</span>
          </Link>
          <Link href="/#courses" className="text-sm hover:underline">
            Back to Courses
          </Link>
        </div>
      </header>

      {/* Page Header */}
      <div className="bg-gradient-to-b from-primary/10 to-background py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">{category.name}</h1>
          <p className="text-xl text-muted-foreground max-w-3xl text-pretty leading-relaxed">{category.description}</p>
        </div>
      </div>

      {/* Course List */}
      <CourseList category={category} />
    </div>
  )
}
