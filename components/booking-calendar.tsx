"use client"

import { Calendar } from "@/components/ui/calendar"

interface BookingCalendarProps {
  selectedDates: {
    from: Date | undefined
    to: Date | undefined
  }
  onSelectDates: (dates: { from: Date | undefined; to: Date | undefined }) => void
}

export function BookingCalendar({ selectedDates, onSelectDates }: BookingCalendarProps) {
  // Mock unavailable dates - in production, this would come from an API
  const unavailableDates = [
    new Date(2025, 9, 15),
    new Date(2025, 9, 16),
    new Date(2025, 9, 17),
    new Date(2025, 9, 25),
    new Date(2025, 9, 26),
  ]

  const handleSelect = (range: { from: Date | undefined; to: Date | undefined } | undefined) => {
    if (range) {
      onSelectDates(range)
    } else {
      onSelectDates({ from: undefined, to: undefined })
    }
  }

  return (
    <div className="w-full">
      <Calendar
        mode="range"
        selected={selectedDates}
        onSelect={handleSelect}
        disabled={(date) => {
          // Disable past dates
          const today = new Date()
          today.setHours(0, 0, 0, 0)
          if (date < today) return true

          // Disable unavailable dates
          return unavailableDates.some(
            (unavailableDate) =>
              date.getDate() === unavailableDate.getDate() &&
              date.getMonth() === unavailableDate.getMonth() &&
              date.getFullYear() === unavailableDate.getFullYear(),
          )
        }}
        numberOfMonths={1}
        className="rounded-md border w-full"
      />
    </div>
  )
}
