import { 
  Crown, Star, PenTool, Coins, Shield, Heart, Users, Globe, 
  Briefcase, Droplet, Megaphone, Edit, Activity, 
  Linkedin, Instagram, Twitter 
} from "lucide-react";

interface BoardMember {
  title: string;
  icon: any;
  gradient: string;
}

export default function BoardOfDirectors() {
  const boardMembers: BoardMember[] = [
    {
      title: "President",
      icon: Crown,
      gradient: "from-rotary-red to-rotary-red-dark"
    },
    {
      title: "Vice President",
      icon: Star,
      gradient: "from-rotary-blue to-rotary-blue-light"
    },
    {
      title: "Secretary",
      icon: PenTool,
      gradient: "from-rotary-gold to-rotary-gold-light"
    },
    {
      title: "Treasurer",
      icon: Coins,
      gradient: "from-green-500 to-green-600"
    },
    {
      title: "Sergeant-at-Arms",
      icon: Shield,
      gradient: "from-purple-500 to-purple-600"
    },
    {
      title: "Community Service Director",
      icon: Heart,
      gradient: "from-rotary-red to-rotary-red-dark"
    },
    {
      title: "Club Service Director",
      icon: Users,
      gradient: "from-rotary-blue to-rotary-blue-light"
    },
    {
      title: "International Service Director",
      icon: Globe,
      gradient: "from-rotary-gold to-rotary-gold-light"
    },
    {
      title: "Professional Service Director",
      icon: Briefcase,
      gradient: "from-indigo-500 to-indigo-600"
    },
    {
      title: "Blood Donation Director",
      icon: Droplet,
      gradient: "from-red-500 to-red-600"
    },
    {
      title: "Public Relations Director",
      icon: Megaphone,
      gradient: "from-pink-500 to-pink-600"
    },
    {
      title: "Club Editor",
      icon: Edit,
      gradient: "from-teal-500 to-teal-600"
    },
    {
      title: "Sports Director",
      icon: Activity,
      gradient: "from-orange-500 to-orange-600"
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
              className="card-hover bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl shadow-xl border border-gray-100"
              data-testid={`card-board-member-${index}`}
            >
              <div className="text-center">
                <div className={`w-20 h-20 bg-gradient-to-br ${member.gradient} rounded-full mx-auto mb-4 flex items-center justify-center`}>
                  <member.icon className="text-white h-8 w-8" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2" data-testid={`text-board-title-${index}`}>
                  {member.title}
                </h3>
                <div className="flex justify-center space-x-3 mt-4">
                  <a 
                    href="#" 
                    className="text-rotary-blue hover:text-rotary-blue-light transition-colors duration-300"
                    data-testid={`link-linkedin-${index}`}
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a 
                    href="#" 
                    className="text-pink-500 hover:text-pink-600 transition-colors duration-300"
                    data-testid={`link-instagram-${index}`}
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a 
                    href="#" 
                    className="text-rotary-blue hover:text-blue-600 transition-colors duration-300"
                    data-testid={`link-twitter-${index}`}
                  >
                    <Twitter className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
