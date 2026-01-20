import { ArrowRight } from "lucide-react";
import Image from "next/image";

export function HeroSection() {
  const scrollToCalendar = () => {
    const calendarSection = document.getElementById("availability-calendar");
    calendarSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-20 px-6 max-w-6xl mx-auto bg-linear-to-b from-green-800 to-green-600 text-white">
      <div className="flex flex-col md:flex-row items-center gap-12">
        {/* المحتوى النصي */}
        <div className="md:w-2/3 text-center md:text-left">
          <h1 className="mb-2 text-3xl font-bold">Hussein Mahfouz</h1>
          <p className="text-gray-300 mb-6 text-lg">
            Garda Vetted Arabic | English Interpreter
          </p>

          <p className="text-green-200 mb-8 leading-relaxed max-w-2xl">
            Egyptian Irish citizen – a Garda Vetted and accredited
            Arabic-English Interpreter. I have lived in Europe for over 20 years
            and have spent the last 15 years working in Ireland&apos;s airline
            industry along with interpreting. Garda vetting clearance reflects
            my reliability and trustworthiness. I am committed to
            professionalism by ensuring confidentiality, privacy, and
            impartiality at all times. Thank you, Hussein Mahfouz.
          </p>

          <button
            onClick={scrollToCalendar}
            className="bg-green-400 hover:bg-green-800 text-white px-8 py-3 rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer
            hover:scale-105 focus:outline-none ring-2 ring-green-300
            "
          >
            Book now
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* الصورة الشخصية */}
        <div className="md:w-1/3 flex justify-center">
          <div className="w-90 h-100 rounded-full overflow-hidden shadow-lg">
            <Image
              width={258}
              height={256}
              src="/images/IMG-20260102-WA0008.jpg"
              alt="صورة شخصية Hussein Mahfouz"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
