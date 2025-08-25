import { 
  Crown, Star, PenTool, Coins, Shield, Heart, Users, Globe, 
  Briefcase, Droplet, Megaphone, Edit, Activity, 
  Linkedin, Instagram, Twitter 
} from "lucide-react";

interface BoardMember {
  title: string;
  name: string;
  photo?: string;
  icon: any;
  gradient: string;
  socialMedia: {
    linkedin?: string;
    instagram?: string;
    twitter?: string;
  };
}

export default function BoardOfDirectors() {
  const boardMembers: BoardMember[] = [
    {
      title: "President",
      name: "Alex Johnson",
      icon: Crown,
      gradient: "from-rotary-red to-rotary-red-dark",
      socialMedia: {
        linkedin: "https://linkedin.com/in/alexjohnson",
        instagram: "https://instagram.com/alexjohnson",
        twitter: "https://twitter.com/alexjohnson"
      }
    },
    {
      title: "Vice President",
      name: "Sarah Chen",
      icon: Star,
      gradient: "from-rotary-blue to-rotary-blue-light",
      socialMedia: {
        linkedin: "https://linkedin.com/in/sarahchen",
        instagram: "https://instagram.com/sarahchen",
        twitter: "https://twitter.com/sarahchen"
      }
    },
    {
      title: "Secretary",
      name: "Michael Rodriguez",
      icon: PenTool,
      gradient: "from-rotary-gold to-rotary-gold-light",
      socialMedia: {
        linkedin: "https://linkedin.com/in/michaelrodriguez",
        instagram: "https://instagram.com/michaelrodriguez"
      }
    },
    {
      title: "Treasurer",
      name: "Emily Davis",
      icon: Coins,
      gradient: "from-green-500 to-green-600",
      socialMedia: {
        linkedin: "https://linkedin.com/in/emilydavis",
        twitter: "https://twitter.com/emilydavis"
      }
    },
    {
      title: "Sergeant-at-Arms",
      name: "David Kim",
      icon: Shield,
      gradient: "from-purple-500 to-purple-600",
      socialMedia: {
        linkedin: "https://linkedin.com/in/davidkim",
        instagram: "https://instagram.com/davidkim"
      }
    },
    {
      title: "Community Service Director",
      name: "Jessica Brown",
      icon: Heart,
      gradient: "from-rotary-red to-rotary-red-dark",
      socialMedia: {
        linkedin: "https://linkedin.com/in/jessicabrown",
        instagram: "https://instagram.com/jessicabrown",
        twitter: "https://twitter.com/jessicabrown"
      }
    },
    {
      title: "Club Service Director",
      name: "Ryan Patel",
      icon: Users,
      gradient: "from-rotary-blue to-rotary-blue-light",
      socialMedia: {
        linkedin: "https://linkedin.com/in/ryanpatel",
        twitter: "https://twitter.com/ryanpatel"
      }
    },
    {
      title: "International Service Director",
      name: "Amanda Wilson",
      icon: Globe,
      gradient: "from-rotary-gold to-rotary-gold-light",
      socialMedia: {
        linkedin: "https://linkedin.com/in/amandawilson",
        instagram: "https://instagram.com/amandawilson"
      }
    },
    {
      title: "Professional Service Director",
      name: "James Lee",
      icon: Briefcase,
      gradient: "from-indigo-500 to-indigo-600",
      socialMedia: {
        linkedin: "https://linkedin.com/in/jameslee",
        twitter: "https://twitter.com/jameslee"
      }
    },
    {
      title: "Blood Donation Director",
      name: "Maria Garcia",
      icon: Droplet,
      gradient: "from-red-500 to-red-600",
      socialMedia: {
        linkedin: "https://linkedin.com/in/mariagarcia",
        instagram: "https://instagram.com/mariagarcia"
      }
    },
    {
      title: "Public Relations Director",
      name: "Kevin Zhang",
      icon: Megaphone,
      gradient: "from-pink-500 to-pink-600",
      socialMedia: {
        linkedin: "https://linkedin.com/in/kevinzhang",
        instagram: "https://instagram.com/kevinzhang",
        twitter: "https://twitter.com/kevinzhang"
      }
    },
    {
      title: "Club Editor",
      name: "Rachel Thompson",
      icon: Edit,
      gradient: "from-teal-500 to-teal-600",
      socialMedia: {
        linkedin: "https://linkedin.com/in/rachelthompson",
        twitter: "https://twitter.com/rachelthompson"
      }
    },
    {
      title: "Sports Director",
      name: "Chris Martin",
      icon: Activity,
      gradient: "from-orange-500 to-orange-600",
      socialMedia: {
        linkedin: "https://linkedin.com/in/chrismartin",
        instagram: "https://instagram.com/chrismartin"
      }
    }
  ];

  return (
    <section id="board-directors" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4" data-testid="text-board-title">
            Board of <span className="gradient-text">Directors</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="text-board-subtitle">
            Meet our dedicated leadership team driving positive change
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {boardMembers.map((member, index) => (
            <div 
              key={member.title}
              className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden border border-gray-100"
              data-testid={`card-board-member-${index}`}
            >
              {/* Background gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${member.gradient} opacity-5 group-hover:opacity-10 transition-opacity duration-300`} />
              
              <div className="relative p-8 text-center">
                {/* Photo or Icon */}
                <div className="relative mb-6">
                  {member.photo ? (
                    <img 
                      src={member.photo} 
                      alt={member.name}
                      className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-white shadow-lg"
                      data-testid={`img-member-photo-${index}`}
                    />
                  ) : (
                    <div className={`w-24 h-24 bg-gradient-to-br ${member.gradient} rounded-full mx-auto flex items-center justify-center shadow-lg border-4 border-white`}>
                      <member.icon className="text-white h-10 w-10" />
                    </div>
                  )}
                  {/* Decorative ring */}
                  <div className={`absolute inset-0 w-24 h-24 rounded-full bg-gradient-to-br ${member.gradient} opacity-20 animate-pulse mx-auto`} />
                </div>
                
                {/* Name */}
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-rotary-red transition-colors duration-300" data-testid={`text-member-name-${index}`}>
                  {member.name}
                </h3>
                
                {/* Title/Designation */}
                <p className="text-sm font-semibold text-gray-600 mb-6 uppercase tracking-wide" data-testid={`text-board-title-${index}`}>
                  {member.title}
                </p>
                
                {/* Social Media Icons */}
                <div className="flex justify-center space-x-4">
                  {member.socialMedia.linkedin && (
                    <a 
                      href={member.socialMedia.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-gray-100 hover:bg-rotary-blue text-gray-600 hover:text-white rounded-lg transition-all duration-300 transform hover:scale-110 hover:shadow-md"
                      data-testid={`link-linkedin-${index}`}
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                  )}
                  {member.socialMedia.instagram && (
                    <a 
                      href={member.socialMedia.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-gray-100 hover:bg-pink-500 text-gray-600 hover:text-white rounded-lg transition-all duration-300 transform hover:scale-110 hover:shadow-md"
                      data-testid={`link-instagram-${index}`}
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                  )}
                  {member.socialMedia.twitter && (
                    <a 
                      href={member.socialMedia.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-gray-100 hover:bg-blue-500 text-gray-600 hover:text-white rounded-lg transition-all duration-300 transform hover:scale-110 hover:shadow-md"
                      data-testid={`link-twitter-${index}`}
                    >
                      <Twitter className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
              
              {/* Decorative bottom accent */}
              <div className={`h-1 bg-gradient-to-r ${member.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
            </div>
          ))}
        </div>
        
        {/* Call to action */}
        <div className="text-center mt-16">
          <p className="text-lg text-gray-600 mb-6">
            Interested in joining our leadership team?
          </p>
          <a 
            href="/register"
            className="inline-block bg-gradient-to-r from-rotary-red to-rotary-red-dark hover:from-rotary-red-dark hover:to-rotary-red text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
            data-testid="link-join-leadership"
          >
            Join Our Community
          </a>
        </div>
      </div>
    </section>
  );
}
