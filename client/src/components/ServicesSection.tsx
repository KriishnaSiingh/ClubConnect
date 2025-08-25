import { Heart, TrendingUp, Globe, Users } from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      icon: Heart,
      title: "Community Service",
      description: "Local projects that address community needs and improve lives in our neighborhood.",
      gradient: "from-rotary-red to-rotary-red-dark"
    },
    {
      icon: TrendingUp,
      title: "Professional Development",
      description: "Workshops and seminars to enhance career skills and professional networking.",
      gradient: "from-rotary-blue to-rotary-blue-light"
    },
    {
      icon: Globe,
      title: "International Service",
      description: "Global initiatives that promote peace and understanding across cultures.",
      gradient: "from-rotary-gold to-rotary-gold-light"
    },
    {
      icon: Users,
      title: "Club Service",
      description: "Fellowship activities that strengthen bonds among members and enhance club unity.",
      gradient: "from-purple-500 to-pink-500"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4" data-testid="text-focus-title">
            Our <span className="gradient-text">Focus Areas</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="text-focus-subtitle">
            Making a difference through targeted community service initiatives
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={service.title}
              className="card-hover bg-white p-8 rounded-2xl shadow-xl"
              data-testid={`card-service-${index}`}
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center mb-6`}>
                <service.icon className="text-white text-2xl h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4" data-testid={`text-service-title-${index}`}>
                {service.title}
              </h3>
              <p className="text-gray-600" data-testid={`text-service-description-${index}`}>
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
