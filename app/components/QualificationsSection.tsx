import { Award, Briefcase, Target } from "lucide-react";
import AnimatedSection from "./animations/AnimatedSection";
import AnimatedCard from "./animations/AnimatedCard";

interface QualificationCardProps {
  icon: React.ReactNode;
  title: string;
  items: string[];
  link?: string;
}

function QualificationCard({
  icon,
  title,
  items,
  link,
}: QualificationCardProps) {
  return (
    <div className="bg-white/90 backdrop-blur-sm p-6 rounded-lg border border-green-300 shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        <div className="text-green-700">{icon}</div>
        <h3 className="font-semibold">{title}</h3>
      </div>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li
            key={index}
            className="text-gray-700 pr-4 relative before:content-['•'] before:absolute before:right-0 before:text-green-700"
          >
            {item}
          </li>
        ))}
      </ul>
      {link && (
        <div className="mt-4">
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-800 underline hover:text-green-600"
          >
            Verify Certification
          </a>
        </div>
      )}
    </div>
  );
}

export function QualificationsSection() {
  const qualifications = [
    {
      icon: <Award className="w-6 h-6" />,
      title: "Education & Certifications",
      items: [
        "MSc in Work and Organizational Behaviour, Dublin City University, Ireland",
        "B.A. Faculty of Commerce, Cairo University, Egypt",
        "CIOL Professional English Speaker, Chartered Institute of Linguists, UK, Registration #94561, 2025",
        "Associate Member (ACIL), Chartered Institute of Linguists (CIOL), 2025 – Present",
        "Court, Garda and Medical Interpreter Training",
        "TUSLA - Children First Program Training, hseIreland.ie",
        "Dr. Paul Ekman’s Micro, Subtle and Profile Expressions Training",
        "Unconscious Bias Training, LinkedIn Learning",
        "Garda Vetted",
      ],
      link: "https://www.ciol.org.uk/certified-english-register?last_name=Mahfouz",
    },
    {
      icon: <Briefcase className="w-6 h-6" />,
      title: "Experience",
      items: [
        "Arabic-English interpreting experience with integrity",
        "Strong communication skills, cultural awareness, and professionalism",
        "Interpreting across Community, Legal, Garda, Medical, and Court sectors",
        "Face-to-face, telephone, and video link interpreting",
        "Dedicated to accurate, confidential, and culturally sensitive service",
      ],
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Interpreting Sectors",
      items: [
        "Community interpreting for Refugee, Asylum and Legal Services",
        "An Garda Síochána, Prison and Garda National Immigration Bureau",
        "Irish Courts Service and Department of Justice and Equality",
        "Hospitals and HSE",
      ],
    },
  ];

  return (
    <section className="py-16 px-6 bg-green-600 bg-linear-to-b from-green-600 to-green-800">
      <AnimatedSection className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center mb-12 text-2xl font-bold">
            Qualifications & Experience
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {qualifications.map((qual, index) => (
              <AnimatedCard key={index}>
                <QualificationCard
                  icon={qual.icon}
                  title={qual.title}
                  items={qual.items}
                  link={qual.link ? qual.link : undefined}
                />
              </AnimatedCard>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}
