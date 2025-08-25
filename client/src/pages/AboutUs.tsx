import { useEffect } from "react";
import { Users, Globe, Heart, TrendingUp } from "lucide-react";
import BoardOfDirectors from "@/components/BoardOfDirectors";

export default function AboutUs() {
  useEffect(() => {
    // Handle hash navigation
    if (window.location.hash) {
      const element = document.querySelector(window.location.hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  return (
    <div className="pt-20">
      {/* Rotaract Club NIET Section */}
      <section id="rotaract-club" className="py-20 bg-gradient-to-br from-rotary-blue to-rotary-red">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6" data-testid="text-about-hero-title">
              About Rotaract Club NIET
            </h1>
            <p className="text-xl text-gray-200 max-w-4xl mx-auto leading-relaxed" data-testid="text-about-hero-description">
              Empowering young leaders to create positive change through service, fellowship, and professional development
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6" data-testid="text-our-story-title">
                Our <span className="gradient-text">Story</span>
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p data-testid="text-story-paragraph-1">
                  Rotaract Club NIET was established as part of the global Rotaract movement, bringing together young professionals and students who are passionate about making a difference in their communities and the world.
                </p>
                <p data-testid="text-story-paragraph-2">
                  Our club serves as a platform for developing leadership skills, building professional networks, and implementing meaningful service projects that address real community needs. We believe in the power of youth to create lasting positive change.
                </p>
                <p data-testid="text-story-paragraph-3">
                  Through our various initiatives, we focus on community service, professional development, international understanding, and club fellowship, always guided by Rotary's motto: "Service Above Self."
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="card-hover bg-gradient-to-br from-rotary-red to-rotary-red-dark p-6 rounded-2xl text-white">
                <Users className="h-12 w-12 mb-4" />
                <h3 className="text-2xl font-bold mb-2" data-testid="text-members-stat">50+</h3>
                <p data-testid="text-members-label">Active Members</p>
              </div>
              <div className="card-hover bg-gradient-to-br from-rotary-blue to-rotary-blue-light p-6 rounded-2xl text-white">
                <Globe className="h-12 w-12 mb-4" />
                <h3 className="text-2xl font-bold mb-2" data-testid="text-projects-stat">25+</h3>
                <p data-testid="text-projects-label">Projects Completed</p>
              </div>
              <div className="card-hover bg-gradient-to-br from-rotary-gold to-rotary-gold-light p-6 rounded-2xl text-white">
                <Heart className="h-12 w-12 mb-4" />
                <h3 className="text-2xl font-bold mb-2" data-testid="text-impact-stat">1000+</h3>
                <p data-testid="text-impact-label">Lives Impacted</p>
              </div>
              <div className="card-hover bg-gradient-to-br from-purple-500 to-pink-500 p-6 rounded-2xl text-white">
                <TrendingUp className="h-12 w-12 mb-4" />
                <h3 className="text-2xl font-bold mb-2" data-testid="text-years-stat">5+</h3>
                <p data-testid="text-years-label">Years of Service</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission & Vision */}
      <section className="py-20 bg-gradient-to-r from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="card-hover bg-white p-8 rounded-2xl shadow-xl">
              <h3 className="text-3xl font-bold text-gray-900 mb-6" data-testid="text-mission-title">
                Our <span className="gradient-text">Mission</span>
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed" data-testid="text-mission-description">
                To provide opportunities for young people to enhance their knowledge and skills, develop leadership abilities, and serve their communities while promoting international understanding and goodwill.
              </p>
            </div>
            <div className="card-hover bg-white p-8 rounded-2xl shadow-xl">
              <h3 className="text-3xl font-bold text-gray-900 mb-6" data-testid="text-vision-title">
                Our <span className="gradient-text">Vision</span>
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed" data-testid="text-vision-description">
                To be a leading force in developing young leaders who will positively impact their communities and contribute to building a more peaceful and just world through service and fellowship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Board of Directors */}
      <BoardOfDirectors />
    </div>
  );
}
