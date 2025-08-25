import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function AboutPreview() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4" data-testid="text-about-title">
            About <span className="gradient-text">Rotaract</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="text-about-subtitle">
            A global network of young leaders committed to creating positive change
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-in">
            <img 
              src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Community service volunteers working together" 
              className="rounded-2xl shadow-2xl w-full h-auto"
              data-testid="img-community-service"
            />
          </div>
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-900" data-testid="text-service-title">
              Service Above Self
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed" data-testid="text-about-description">
              Rotaract Club NIET is a dynamic community of young professionals and students dedicated to addressing community needs, promoting international understanding, and advancing world peace through service.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-6 bg-gradient-to-br from-rotary-red to-rotary-red-dark rounded-xl text-white">
                <div className="text-3xl font-bold" data-testid="text-members-count">50+</div>
                <div className="text-sm" data-testid="text-members-label">Active Members</div>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-rotary-blue to-rotary-blue-light rounded-xl text-white">
                <div className="text-3xl font-bold" data-testid="text-projects-count">25+</div>
                <div className="text-sm" data-testid="text-projects-label">Projects Completed</div>
              </div>
            </div>
            <Link 
              href="/about" 
              className="inline-flex items-center text-rotary-red hover:text-rotary-red-dark font-semibold transition-colors duration-300"
              data-testid="link-learn-more-about"
            >
              Learn More About Us <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
