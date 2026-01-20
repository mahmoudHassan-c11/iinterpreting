"use client";
import { Calendar } from "lucide-react";
import { useEffect, useState } from "react";

interface AvailabilityCalendarProps {
  onDateSelect: (date: string, availability: "full" | "partial") => void;
}
interface DayStatus {
  date: string;
  day: string;
  availability: "full" | "partial";
}

export function AvailabilityCalendar({
  onDateSelect,
}: AvailabilityCalendarProps) {
  const [days, setDays] = useState<DayStatus[]>([]);

  // useEffect(() => {
  //   const fetchAvailability = async () => {
  //     const res = await fetch("/api/availability");
  //     const data: DayStatus[] = await res.json();
  //     setDays(data);
  //   };
  //   fetchAvailability();
  // }, []);

  // أيام الشهر الحالي مع حالة التوفر

useEffect(() => {
  const fetchAvailability = async () => {
    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/"; // مهم للإنتاج

      const res = await fetch(`${baseUrl}/api/availability`);

      if (!res.ok) {
        throw new Error("Failed to fetch availability");
      }

      const data: DayStatus[] = await res.json();
      setDays(data);
    } catch (error) {
      console.error("Error fetching availability:", error);
      setDays([]); // يمنع الكراش لو في مشكلة
    }
  };

  fetchAvailability();
}, []);


  console.log(days);
  
  
  return (
    <section id="availability-calendar" className="py-16 px-6 bg-green-600">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <Calendar className="w-8 h-8 text-green-700" />
            <h2>Availability Calendar</h2>
          </div>
          <p className="text-gray-600">
            Select a suitable day based on availability
          </p>
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-6 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-600 rounded"></div>
            <span className="text-gray-800">Full Day Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-orange-500 rounded"></div>
            <span className="text-gray-800">Part Day Available</span>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {days.length === 0 && (
            <p className="text-center text-6xl col-span-full text-red-500">
              No Availability Days
            </p>
          )}
          {days.map((day) => {
            const isFull = day.availability === "full";

            return (
              <button
                key={day.date}
                onClick={() => onDateSelect(day.date, day.availability)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  isFull
                    ? "border-green-600 bg-green-100 hover:bg-green-200"
                    : "border-orange-500 bg-orange-100 hover:bg-orange-200"
                }`}
              >
                <div className="text-center">
                  <div
                    className={`mb-1 ${
                      isFull ? "text-green-800" : "text-orange-800"
                    }`}
                  >
                    {day.day}
                  </div>
                  <div
                    className={`text-sm font-medium ${
                      isFull ? "text-green-700" : "text-orange-700"
                    }`}
                  >
                    {isFull ? "Full Day Available" : "Part Day Available"}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-8 text-center text-gray-500 text-sm">
          * Calendar is updated regularly
        </div>
      </div>
    </section>
  );
}
