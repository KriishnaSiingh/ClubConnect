import { useEffect } from "react";
import { Calendar, Camera, FileText, Book, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function ClubLibrary() {
  useEffect(() => {
    // Handle hash navigation
    if (window.location.hash) {
      const element = document.querySelector(window.location.hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  const libraryItems = [
    {
      id: "events",
      title: "Events",
      description: "Discover our upcoming and past events, workshops, and community service activities.",
      icon: Calendar,
      gradient: "from-rotary-red to-rotary-red-dark",
      color: "text-white"
    },
    {
      id: "media",
      title: "Media",
      description: "Browse our photo gallery and video content showcasing club activities and achievements.",
      icon: Camera,
      gradient: "from-rotary-blue to-rotary-blue-light",
      color: "text-white"
    },
    {
      id: "blogs",
      title: "Blogs",
      description: "Read inspiring stories, member experiences, and insights from our club community.",
      icon: Book,
      gradient: "from-rotary-gold to-rotary-gold-light",
      color: "text-white"
    },
    {
      id: "reports",
      title: "Reports",
      description: "Access annual reports, project summaries, and club documentation.",
      icon: FileText,
      gradient: "from-purple-500 to-purple-600",
      color: "text-white"
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-rotary-blue to-rotary-red">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6" data-testid="text-library-hero-title">
              Club <span className="text-rotary-gold">Library</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-4xl mx-auto leading-relaxed" data-testid="text-library-hero-description">
              Explore our collection of events, media, blogs, and reports documenting our journey of service and impact
            </p>
          </div>
        </div>
      </section>

      {/* Library Sections */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {libraryItems.map((item, index) => (
              <div 
                key={item.id}
                id={item.id}
                className={`card-hover bg-gradient-to-br ${item.gradient} p-8 rounded-2xl shadow-xl ${item.color}`}
                data-testid={`card-library-${item.id}`}
              >
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center mb-6">
                  <item.icon className="text-white text-2xl h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold mb-4" data-testid={`text-library-title-${index}`}>
                  {item.title}
                </h3>
                <p className="text-gray-100 mb-6" data-testid={`text-library-description-${index}`}>
                  {item.description}
                </p>
                <Link 
                  href={`#${item.id}`}
                  className="inline-flex items-center text-white hover:text-gray-200 font-semibold transition-colors duration-300"
                  data-testid={`link-view-${item.id}`}
                >
                  View {item.title} <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section className="py-20 bg-gradient-to-r from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6" data-testid="text-coming-soon-title">
            More Content <span className="gradient-text">Coming Soon</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8" data-testid="text-coming-soon-description">
            We're continuously working to add more content to our library. Check back regularly for new events, photos, blog posts, and reports from our club activities.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="card-hover bg-white p-6 rounded-2xl shadow-xl">
              <Calendar className="h-12 w-12 text-rotary-red mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2" data-testid="text-upcoming-events">Upcoming Events</h3>
              <p className="text-gray-600" data-testid="text-upcoming-events-description">
                Stay tuned for our exciting upcoming community service projects and social events.
              </p>
            </div>
            <div className="card-hover bg-white p-6 rounded-2xl shadow-xl">
              <Camera className="h-12 w-12 text-rotary-blue mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2" data-testid="text-photo-gallery">Photo Gallery</h3>
              <p className="text-gray-600" data-testid="text-photo-gallery-description">
                Browse through our collection of memorable moments from various club activities.
              </p>
            </div>
            <div className="card-hover bg-white p-6 rounded-2xl shadow-xl">
              <FileText className="h-12 w-12 text-rotary-gold mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2" data-testid="text-annual-reports">Annual Reports</h3>
              <p className="text-gray-600" data-testid="text-annual-reports-description">
                Read about our annual achievements and impact in the community.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
