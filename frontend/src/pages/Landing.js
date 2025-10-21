import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Briefcase, Users, Search, Star, MessageSquare, ShieldCheck } from "lucide-react";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Briefcase className="h-8 w-8 text-indigo-600" />
            <span className="text-2xl font-bold text-gray-900">WorkHub</span>
          </div>
          <div className="flex gap-3">
            <Button data-testid="header-login-btn" variant="ghost" onClick={() => navigate('/login')}>
              Login
            </Button>
            <Button data-testid="header-signup-btn" onClick={() => navigate('/register')}>
              Sign Up
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
          Find Local Workers.
          <br />
          <span className="text-indigo-600">Get Things Done.</span>
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          Connect with skilled professionals in your area - from plumbers and electricians to carpenters and painters. Your local workforce marketplace.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button data-testid="hero-find-workers-btn" size="lg" className="text-lg px-8 py-6" onClick={() => navigate('/register')}>
            <Search className="mr-2 h-5 w-5" />
            Find Workers
          </Button>
          <Button data-testid="hero-join-worker-btn" size="lg" variant="outline" className="text-lg px-8 py-6" onClick={() => navigate('/register')}>
            <Users className="mr-2 h-5 w-5" />
            Join as Worker
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-gray-900">
          Why Choose WorkHub?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow" data-testid="feature-verified">
            <div className="bg-indigo-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
              <ShieldCheck className="h-7 w-7 text-indigo-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Verified Professionals</h3>
            <p className="text-gray-600">
              All workers are verified with ratings and reviews from previous clients.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow" data-testid="feature-messaging">
            <div className="bg-purple-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
              <MessageSquare className="h-7 w-7 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Direct Messaging</h3>
            <p className="text-gray-600">
              Chat directly with workers to discuss your project requirements.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow" data-testid="feature-ratings">
            <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
              <Star className="h-7 w-7 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Rating System</h3>
            <p className="text-gray-600">
              Leave reviews and ratings to help others find the best professionals.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 shadow-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Join thousands of hirers and workers already using WorkHub to connect and get work done.
          </p>
          <Button data-testid="cta-get-started-btn" size="lg" className="bg-white text-indigo-600 hover:bg-gray-100 text-lg px-8 py-6" onClick={() => navigate('/register')}>
            Get Started Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2025 WorkHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
