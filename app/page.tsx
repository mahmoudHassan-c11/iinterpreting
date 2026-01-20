"use client";
import { useState } from "react";
import { HeroSection } from "@/app/components/HeroSection";
import { QualificationsSection } from "@/app/components/QualificationsSection";
import { ServicesSection } from "@/app/components/ServicesSection";
import { AvailabilityCalendar } from "@/app/components/AvailabilityCalendar";
import { BookingModal } from "@/app/components/BookingModal";
import toast from "react-hot-toast";
export default function App() {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDateSelect = (date: string, isAvailable: boolean) => {
    if (isAvailable) {
      setSelectedDate(date);
      setIsModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedDate(null);
  };

  const handleSubmitBooking = async (formData: {
    name: string;
    contact: string;
    message: string;
  }) => {
    try {
      const res = await fetch("api/send-booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          date: selectedDate,
          ...formData,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        toast.success("Booking submitted successfully!");
        handleCloseModal();
      } else {
        toast.error(
          data.error || "Failed to submit booking. Please try again."
        );
        console.error("Booking error:", data.error);
      }
    } catch (error) {
      console.error("Network error:", error);
      toast.error("An error occurred. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-green-600">
      <HeroSection />
      <QualificationsSection />
      <ServicesSection />
      <AvailabilityCalendar onDateSelect={handleDateSelect} />

      {isModalOpen && (
        <BookingModal
          selectedDate={selectedDate}
          onClose={handleCloseModal}
          onSubmit={handleSubmitBooking}
        />
      )}
    </div>
  );
}
