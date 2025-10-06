export interface Course {
  id: string
  name: string
  description: string
  duration: string
  price: number
  image: string
  highlights: string[]
  requirements?: string[]
  included: string[]
}

export interface CourseCategory {
  id: string
  name: string
  description: string
  courses: Course[]
}

export const coursesData: Record<string, CourseCategory> = {
  beginner: {
    id: "beginner",
    name: "Beginner Courses",
    description:
      "Perfect for those new to diving. Our beginner courses provide a safe and exciting introduction to the underwater world with experienced instructors guiding you every step of the way.",
    courses: [
      {
        id: "bubble-dive",
        name: "Bubble Dive",
        description:
          "A fun introduction to scuba diving for children aged 8-10. Experience breathing underwater in a safe, shallow pool environment with specially designed equipment. This program builds confidence and introduces basic diving concepts through games and activities.",
        duration: "1-2 hours",
        price: 45,
        image: "/children-learning-to-scuba-dive-in-pool.jpg",
        highlights: [
          "Designed for children aged 8-10",
          "Shallow pool environment",
          "Child-sized equipment",
          "Fun and educational",
          "Certificate of completion",
        ],
        requirements: ["Must be 8-10 years old", "Parental consent required", "Basic swimming ability"],
        included: ["All equipment", "Qualified instructor", "Certificate", "Photos"],
      },
      {
        id: "try-dive",
        name: "Try Dive",
        description:
          "Your first scuba diving experience! Start with a pool session to learn basic skills, then venture into the beautiful Mediterranean Sea for a guided dive up to 6 meters. No certification required - just bring your sense of adventure!",
        duration: "Half day (3-4 hours)",
        price: 65,
        image: "/beginner-scuba-diving-lesson-in-clear-water.jpg",
        highlights: [
          "Pool training session",
          "Open water dive to 6m",
          "All equipment included",
          "No experience needed",
          "Small group sizes",
        ],
        requirements: ["Minimum age 10 years", "Basic swimming ability", "Good health"],
        included: ["All diving equipment", "Qualified instructor", "Insurance", "Refreshments"],
      },
      {
        id: "family-try-dive",
        name: "Family Try Dive",
        description:
          "Share the magic of diving with your family! This special package allows families to experience scuba diving together. After pool training, enjoy a shallow sea dive where everyone can explore the underwater world side by side.",
        duration: "Half day (4 hours)",
        price: 180,
        image: "/family-scuba-diving-together-underwater.jpg",
        highlights: [
          "Perfect for families",
          "Up to 4 participants",
          "Pool and sea dive",
          "Family photos included",
          "Flexible scheduling",
        ],
        requirements: ["Minimum age 10 years", "At least one adult", "Basic swimming ability"],
        included: ["Equipment for all", "Two instructors", "Underwater photos", "Family certificate"],
      },
      {
        id: "try-dive-plus",
        name: "Try Dive Plus",
        description:
          "An extended diving experience for those who want more! After mastering basics in the pool, enjoy two open water dives exploring different sites around Xlendi Bay. Perfect for those considering a full certification course.",
        duration: "Full day (6 hours)",
        price: 95,
        image: "/scuba-diver-exploring-coral-reef.jpg",
        highlights: [
          "Two open water dives",
          "Visit multiple dive sites",
          "Extended underwater time",
          "Detailed briefings",
          "Lunch included",
        ],
        requirements: ["Minimum age 12 years", "Confident swimmer", "Good physical health"],
        included: ["All equipment", "Two dives", "Lunch", "Drinks", "Dive log"],
      },
    ],
  },
  advanced: {
    id: "advanced",
    name: "Advanced Courses",
    description:
      "Take your diving skills to the next level with our advanced training programs. From rescue techniques to specialty certifications, expand your capabilities and explore new underwater environments.",
    courses: [
      {
        id: "advanced-open-water",
        name: "Advanced Open Water Diver",
        description:
          "Build on your Open Water certification with five adventure dives covering different specialties. Improve your navigation, go deeper, try night diving, and explore new aspects of scuba diving with expert guidance.",
        duration: "2-3 days",
        price: 350,
        image: "/advanced-scuba-diver-with-underwater-navigation.jpg",
        highlights: [
          "5 adventure dives",
          "Deep dive to 30m",
          "Underwater navigation",
          "Night dive option",
          "PADI certification",
        ],
        requirements: ["PADI Open Water Diver", "Minimum age 12 years", "Recent diving experience"],
        included: ["All dives", "Course materials", "Certification", "Equipment rental"],
      },
      {
        id: "rescue-diver",
        name: "Rescue Diver",
        description:
          "Learn to prevent and manage diving emergencies. This challenging yet rewarding course teaches you to recognize problems, respond effectively, and assist other divers. Gain confidence and become a safer, more capable diver.",
        duration: "3-4 days",
        price: 420,
        image: "/rescue-diver-training-underwater-emergency.jpg",
        highlights: [
          "Emergency response training",
          "Rescue scenarios",
          "First aid skills",
          "Problem prevention",
          "Confidence building",
        ],
        requirements: ["PADI Advanced Open Water", "EFR certification", "Minimum age 12 years"],
        included: ["Course materials", "Training dives", "Certification", "EFR course option"],
      },
      {
        id: "wreck-diving",
        name: "Wreck Diving Specialty",
        description:
          "Explore the fascinating world of shipwrecks around Gozo. Learn safe wreck penetration techniques, proper use of guidelines, and how to navigate through overhead environments while discovering maritime history.",
        duration: "2 days",
        price: 280,
        image: "/scuba-diver-exploring-shipwreck-underwater.jpg",
        highlights: [
          "4 wreck dives",
          "Penetration techniques",
          "Safety procedures",
          "Historical briefings",
          "Specialty certification",
        ],
        requirements: ["PADI Open Water Diver", "Minimum age 15 years", "Good buoyancy control"],
        included: ["4 dives", "Course materials", "Certification", "Site fees"],
      },
      {
        id: "deep-diving",
        name: "Deep Diver Specialty",
        description:
          "Venture into the deep blue and explore dive sites beyond 18 meters. Learn to manage nitrogen narcosis, plan deep dives safely, and discover the unique marine life and features found in deeper waters.",
        duration: "2 days",
        price: 290,
        image: "/deep-scuba-diving-in-blue-water.jpg",
        highlights: [
          "4 deep dives to 40m",
          "Narcosis management",
          "Deep dive planning",
          "Safety procedures",
          "PADI certification",
        ],
        requirements: ["PADI Adventure Diver", "Minimum age 15 years", "Good diving skills"],
        included: ["4 dives", "Course materials", "Certification", "Deep dive computer"],
      },
    ],
  },
  guided: {
    id: "guided",
    name: "Guided Diving",
    description:
      "Explore the best dive sites around Gozo with our experienced guides. Whether you're interested in wrecks, caves, or marine life, we'll take you to the most spectacular underwater locations the island has to offer.",
    courses: [
      {
        id: "local-shore-dive",
        name: "Local Shore Dive",
        description:
          "Discover the incredible shore diving around Xlendi Bay. Our guides will take you to the best local sites featuring caves, swim-throughs, and abundant marine life. Perfect for all certification levels.",
        duration: "2-3 hours",
        price: 45,
        image: "/shore-diving-in-mediterranean-sea-gozo.jpg",
        highlights: [
          "Xlendi Bay sites",
          "Caves and swim-throughs",
          "Rich marine life",
          "All levels welcome",
          "Small groups",
        ],
        requirements: ["Valid diving certification", "Recent diving experience", "Good health"],
        included: ["Dive guide", "Weights and air", "Site briefing", "Dive log stamp"],
      },
      {
        id: "boat-dive",
        name: "Boat Dive Package",
        description:
          "Access the best dive sites around Gozo by boat. Visit famous locations like the Blue Hole, Inland Sea, and various wrecks. Two-tank dives with surface intervals on board our comfortable dive boat.",
        duration: "Half day (4-5 hours)",
        price: 75,
        image: "/dive-boat-in-gozo-mediterranean.jpg",
        highlights: [
          "Two boat dives",
          "Premium dive sites",
          "Comfortable boat",
          "Surface interval",
          "Refreshments included",
        ],
        requirements: ["Valid diving certification", "Minimum 20 logged dives", "Good buoyancy"],
        included: ["Boat transport", "Two dives", "Weights and air", "Snacks and drinks"],
      },
      {
        id: "wreck-tour",
        name: "Wreck Tour",
        description:
          "Explore Gozo's most famous wrecks including the Um El Faroud, MV Karwela, and HMS Maori. Each dive includes detailed historical briefings and guided tours of these fascinating underwater monuments.",
        duration: "Full day",
        price: 95,
        image: "/famous-shipwreck-diving-gozo-malta.jpg",
        highlights: [
          "Two wreck dives",
          "Historical briefings",
          "Famous wrecks",
          "Experienced guides",
          "Lunch included",
        ],
        requirements: ["Advanced certification", "Wreck diving experience", "Minimum 30 dives"],
        included: ["Boat transport", "Two dives", "Lunch", "Historical information", "Photos"],
      },
      {
        id: "night-dive",
        name: "Night Dive",
        description:
          "Experience the magic of diving after dark. Watch the reef come alive with nocturnal creatures, bioluminescence, and a completely different atmosphere. A unique and unforgettable diving experience.",
        duration: "2-3 hours",
        price: 55,
        image: "/night-scuba-diving-with-flashlight-underwater.jpg",
        highlights: [
          "After sunset dive",
          "Nocturnal marine life",
          "Dive lights provided",
          "Small groups",
          "Unique experience",
        ],
        requirements: ["Advanced certification", "Night dive experience preferred", "Good navigation skills"],
        included: ["Dive guide", "Dive lights", "Weights and air", "Night dive briefing"],
      },
      {
        id: "cave-diving",
        name: "Cave Diving Experience",
        description:
          "Explore Gozo's stunning underwater caves and caverns. Visit sites like the Inland Sea tunnel and various cave systems with proper guidance and safety procedures. An adventure for experienced divers.",
        duration: "Half day",
        price: 85,
        image: "/cave-diving-underwater-cavern-gozo.jpg",
        highlights: [
          "Two cave dives",
          "Spectacular formations",
          "Safety briefings",
          "Experienced guides",
          "Small groups only",
        ],
        requirements: ["Advanced certification", "Excellent buoyancy", "Minimum 50 dives", "Cave diving experience"],
        included: ["Boat transport", "Two dives", "Cave diving lights", "Safety equipment"],
      },
    ],
  },
}

export function getCourseCategory(categoryId: string): CourseCategory | null {
  return coursesData[categoryId] || null
}

export function getCourse(categoryId: string, courseId: string): Course | null {
  const category = getCourseCategory(categoryId)
  if (!category) return null
  return category.courses.find((c) => c.id === courseId) || null
}
