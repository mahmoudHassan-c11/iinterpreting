import { useState } from "react";
import { X, Send } from "lucide-react";

interface BookingModalProps {
  selectedDate: string | null;
  onClose: () => void;
  onSubmit: (formData: {
    name: string;
    contact: string;
    message: string;
  }) => void;
}

export function BookingModal({
  selectedDate,
  onClose,
  onSubmit,
}: BookingModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    message: "",
  });

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.contact) {
      onSubmit(formData);
    }
  };

  // Format date to a readable string
  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full p-6 relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Title */}
        <h3 className="mb-2 pr-8">Book Your Appointment</h3>
        <p className="text-gray-600 mb-6">
          Selected Date:{" "}
          <span className="text-green-700">{formatDate(selectedDate)}</span>
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-gray-700 mb-2">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="name"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your full name"
            />
          </div>

          {/* Contact */}
          <div>
            <label htmlFor="contact" className="block text-gray-700 mb-2">
              Email or Phone <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="contact"
              required
              value={formData.contact}
              onChange={(e) =>
                setFormData({ ...formData, contact: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="example@email.com or 05xxxxxxxx"
            />
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className="block text-gray-700 mb-2">
              Your Message (Optional)
            </label>
            <textarea
              id="message"
              rows={4}
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Tell us about your needs or any notes..."
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-lg transition-colors inline-flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              Submit Booking
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
