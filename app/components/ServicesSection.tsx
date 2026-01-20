import { Code, Users, LineChart, Settings } from "lucide-react";
import AnimatedSection from "./animations/AnimatedSection";
import AnimatedCard from "./animations/AnimatedCard";

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function ServiceCard({ icon, title, description }: ServiceCardProps) {
  return (
    <div className="bg-white/90 backdrop-blur-sm border border-green-300 p-6 rounded-lg hover:shadow-lg transition-shadow hover:border-green-500 shadow-sm">
      <div className="text-green-700 mb-4">{icon}</div>
      <h3 className="mb-3 font-semibold">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}

export function ServicesSection() {
  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Professional Interpreting",
      description:
        "Providing accurate and confidential Arabic-English interpreting services across various sectors including legal, medical, and community services.",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Training & Development",
      description:
        "Training programs for staff and teams to enhance communication, cultural awareness, and interpreting skills.",
    },
    {
      icon: <LineChart className="w-8 h-8" />,
      title: "Face-to-Face & Remote Interpreting",
      description:
        "Offering face-to-face, telephone, and video link interpreting to ensure accessibility in any situation.",
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: "Cultural & Professional Consultancy",
      description:
        "Supporting organizations to navigate cultural nuances and ensuring professional communication standards are maintained.",
    },
  ];

  return (
    <section className="py-16 px-6 bg-green-600 bg-linear-to-b from-green-800 to-green-600">
      <AnimatedSection className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center mb-12 text-2xl font-bold">
            Services Offered
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <AnimatedCard key={index} delay={index}>
                <ServiceCard
                  key={index}
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                />
              </AnimatedCard>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}
