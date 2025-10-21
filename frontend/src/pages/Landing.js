import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Briefcase, Users, Search, Star, MessageSquare, ShieldCheck, 
  TrendingUp, Heart, Sparkles, Award, Globe, ArrowRight,
  CheckCircle2, HandshakeIcon, Hammer, Wrench, PaintBucket
} from "lucide-react";

const Landing = () => {
  const navigate = useNavigate();

  const stats = [
    { value: "10,000+", label: "Workers Empowered" },
    { value: "50,000+", label: "Jobs Completed" },
    { value: "4.9/5", label: "Average Rating" },
    { value: "200+", label: "Cities Served" }
  ];

  const impactStories = [
    {
      name: "Rajesh Kumar",
      role: "Electrician",
      story: "From struggling to find work to earning a steady income. WorkHub changed my family's life.",
      rating: 4.9
    },
    {
      name: "Priya Sharma",
      role: "Carpenter",
      story: "My skills were hidden before. Now I have clients who value my work and pay fairly.",
      rating: 5.0
    },
    {
      name: "Ahmed Ali",
      role: "Plumber",
      story: "No middlemen, no exploitation. Direct connection with customers means better income.",
      rating: 4.8
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur-md sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-2 rounded-lg">
              <Briefcase className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              WorkHub
            </span>
          </div>
          <div className="flex gap-3">
            <Button data-testid="header-login-btn" variant="ghost" onClick={() => navigate('/login')} className="text-gray-700 hover:text-indigo-600">
              Login
            </Button>
            <Button data-testid="header-signup-btn" onClick={() => navigate('/register')} className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700">
              Sign Up
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 py-20 sm:py-28 relative">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-md mb-6">
              <Sparkles className="h-4 w-4 text-yellow-500" />
              <span className="text-sm font-medium text-gray-700">Breaking Barriers, Building Futures</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 mb-6 leading-tight">
              Every Skill Deserves
              <br />
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Recognition & Opportunity
              </span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              We believe <span className="font-semibold text-indigo-600">talent knows no class</span>. 
              Connect skilled workers directly with those who need them—eliminating middlemen, 
              creating dignified work, and breaking the cycle of poverty.
            </p>

            <div className="flex gap-4 justify-center flex-wrap mb-12">
              <Button 
                data-testid="hero-find-workers-btn" 
                size="lg" 
                className="text-lg px-10 py-7 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all" 
                onClick={() => navigate('/register')}
              >
                <Search className="mr-2 h-5 w-5" />
                Find Talented Workers
              </Button>
              <Button 
                data-testid="hero-join-worker-btn" 
                size="lg" 
                variant="outline" 
                className="text-lg px-10 py-7 border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50" 
                onClick={() => navigate('/register')}
              >
                <Users className="mr-2 h-5 w-5" />
                Join as a Worker
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {stats.map((stat, idx) => (
                <div key={idx} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
                  <div className="text-3xl font-bold text-indigo-600 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Our Mission: <span className="text-indigo-600">Dignity Through Work</span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              In a world where skilled workers are often invisible and undervalued, we're creating a platform 
              where <span className="font-semibold text-gray-900">talent shines regardless of background</span>. 
              Every plumber, electrician, carpenter, and craftsperson deserves fair compensation, respect, and opportunity.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative bg-white border-2 border-gray-100 rounded-3xl p-8 hover:border-indigo-200 transition-all">
                <div className="bg-gradient-to-br from-indigo-500 to-purple-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  <TrendingUp className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Breaking Poverty Cycles</h3>
                <p className="text-gray-600 leading-relaxed">
                  By connecting workers directly with customers, we eliminate exploitative middlemen and ensure 
                  fair wages that can lift families out of poverty.
                </p>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative bg-white border-2 border-gray-100 rounded-3xl p-8 hover:border-purple-200 transition-all">
                <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Equality & Respect</h3>
                <p className="text-gray-600 leading-relaxed">
                  Skills matter more than status. We create a level playing field where every worker's 
                  talent is visible, valued, and compensated fairly.
                </p>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-orange-500 rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative bg-white border-2 border-gray-100 rounded-3xl p-8 hover:border-pink-200 transition-all">
                <div className="bg-gradient-to-br from-pink-500 to-orange-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  <Globe className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Economic Empowerment</h3>
                <p className="text-gray-600 leading-relaxed">
                  We're not just a platform—we're a movement to democratize opportunity and create 
                  sustainable livelihoods for skilled workers everywhere.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Simple, Direct, <span className="text-indigo-600">Powerful</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              No middlemen. No exploitation. Just honest connections between skilled workers and those who need them.
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              {/* For Workers */}
              <div className="bg-white rounded-3xl p-8 shadow-lg">
                <div className="flex items-center gap-3 mb-6">
                  <Hammer className="h-8 w-8 text-indigo-600" />
                  <h3 className="text-2xl font-bold text-gray-900">For Workers</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Create Your Profile</h4>
                      <p className="text-gray-600">Showcase your skills, experience, and completed projects</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Set Your Rates</h4>
                      <p className="text-gray-600">You decide your worth—no commission cuts, no hidden fees</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Connect & Earn</h4>
                      <p className="text-gray-600">Get contacted directly by customers who value your skills</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Build Your Reputation</h4>
                      <p className="text-gray-600">Earn reviews and grow your business organically</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* For Hirers */}
              <div className="bg-white rounded-3xl p-8 shadow-lg">
                <div className="flex items-center gap-3 mb-6">
                  <Search className="h-8 w-8 text-purple-600" />
                  <h3 className="text-2xl font-bold text-gray-900">For Hirers</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Search by Skills</h4>
                      <p className="text-gray-600">Find verified professionals in your area instantly</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Review Portfolios</h4>
                      <p className="text-gray-600">See real work, ratings, and reviews from other customers</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Connect Directly</h4>
                      <p className="text-gray-600">Message workers directly to discuss your project</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Hire with Confidence</h4>
                      <p className="text-gray-600">Transparent pricing and verified professionals</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stories */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Real People, <span className="text-indigo-600">Real Impact</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              These are the stories that inspire us every day—proof that when talent meets opportunity, 
              lives change.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {impactStories.map((story, idx) => (
              <div key={idx} className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl p-8 border border-indigo-100 hover:shadow-xl transition-shadow">
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-5 w-5 ${i < Math.floor(story.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
                    />
                  ))}
                  <span className="text-sm font-semibold text-gray-700 ml-1">{story.rating}</span>
                </div>
                <p className="text-gray-700 italic mb-6 leading-relaxed">"{story.story}"</p>
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-indigo-500 to-purple-500 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold">
                    {story.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{story.name}</div>
                    <div className="text-sm text-gray-600">{story.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16 text-gray-900">
            Built for <span className="text-indigo-600">Everyone</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all" data-testid="feature-verified">
              <div className="bg-gradient-to-br from-green-400 to-emerald-500 w-14 h-14 rounded-2xl flex items-center justify-center mb-4">
                <ShieldCheck className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Verified Profiles</h3>
              <p className="text-gray-600 leading-relaxed">
                Every worker is verified with real reviews, ensuring quality and building trust in our community.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all" data-testid="feature-messaging">
              <div className="bg-gradient-to-br from-blue-400 to-indigo-500 w-14 h-14 rounded-2xl flex items-center justify-center mb-4">
                <MessageSquare className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Direct Communication</h3>
              <p className="text-gray-600 leading-relaxed">
                No middlemen means clear communication. Chat directly to discuss requirements and negotiate fairly.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all" data-testid="feature-ratings">
              <div className="bg-gradient-to-br from-yellow-400 to-orange-500 w-14 h-14 rounded-2xl flex items-center justify-center mb-4">
                <Star className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Fair Rating System</h3>
              <p className="text-gray-600 leading-relaxed">
                Transparent feedback helps workers build reputation and customers make informed decisions.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all">
              <div className="bg-gradient-to-br from-purple-400 to-pink-500 w-14 h-14 rounded-2xl flex items-center justify-center mb-4">
                <Award className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Portfolio Showcase</h3>
              <p className="text-gray-600 leading-relaxed">
                Workers can display their best work with photos and project details to attract more clients.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all">
              <div className="bg-gradient-to-br from-red-400 to-pink-500 w-14 h-14 rounded-2xl flex items-center justify-center mb-4">
                <HandshakeIcon className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Fair Pricing</h3>
              <p className="text-gray-600 leading-relaxed">
                Workers set their own rates. No hidden fees. No commission cuts. Just fair compensation for honest work.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all">
              <div className="bg-gradient-to-br from-indigo-400 to-purple-500 w-14 h-14 rounded-2xl flex items-center justify-center mb-4">
                <Wrench className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Multiple Categories</h3>
              <p className="text-gray-600 leading-relaxed">
                From plumbers to carpenters, electricians to painters—all skilled trades in one place.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Join the Movement for Dignified Work
            </h2>
            <p className="text-xl text-indigo-100 mb-10 leading-relaxed">
              Whether you're a skilled worker looking for fair opportunities or someone who values 
              quality craftsmanship—you belong here. Together, we're building a world where 
              <span className="font-semibold text-white"> talent triumphs over class barriers</span>.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button 
                data-testid="cta-get-started-btn" 
                size="lg" 
                className="bg-white text-indigo-600 hover:bg-gray-100 text-lg px-10 py-7 shadow-2xl hover:shadow-xl transition-all" 
                onClick={() => navigate('/register')}
              >
                Start Your Journey Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-2 rounded-lg">
                <Briefcase className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">WorkHub</span>
            </div>
            <p className="text-center md:text-right">
              &copy; 2025 WorkHub. Empowering workers, one connection at a time.
            </p>
          </div>
          <div className="mt-6 pt-6 border-t border-gray-800 text-center">
            <p className="text-sm text-gray-500">
              Breaking barriers. Building futures. Creating equality through opportunity.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
