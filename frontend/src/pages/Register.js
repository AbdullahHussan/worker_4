import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { API, setAuthToken } from "@/App";
import { Briefcase, UserCircle2, Building2 } from "lucide-react";

const Register = ({ setUser }) => {
  const navigate = useNavigate();
  const [userType, setUserType] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    years_of_experience: ""
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate years of experience for workers
    if (userType === 'worker' && (!formData.years_of_experience || parseFloat(formData.years_of_experience) < 0)) {
      toast.error("Please enter valid years of experience");
      return;
    }
    
    setLoading(true);

    try {
      const response = await axios.post(`${API}/auth/register`, {
        email: formData.email,
        password: formData.password,
        name: formData.name,
        user_type: userType
      });

      setAuthToken(response.data.access_token);
      setUser(response.data.user);
      
      // If worker, update profile with years of experience
      if (userType === 'worker') {
        await axios.put(`${API}/workers/profile`, {
          years_of_experience: parseFloat(formData.years_of_experience)
        });
      }
      
      toast.success("Registration successful!");
      navigate(userType === 'worker' ? '/worker/dashboard' : '/hirer/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.detail || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  if (!userType) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center px-4">
        <div className="max-w-4xl w-full">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <Briefcase className="h-12 w-12 text-indigo-600" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-3">Join WorkHub</h1>
            <p className="text-lg text-gray-600">Choose how you want to use WorkHub</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card 
              data-testid="select-worker-card"
              className="cursor-pointer hover:shadow-2xl transition-all duration-300 border-2 hover:border-indigo-500"
              onClick={() => setUserType('worker')}
            >
              <CardHeader className="text-center">
                <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <UserCircle2 className="h-8 w-8 text-indigo-600" />
                </div>
                <CardTitle className="text-2xl">I'm a Worker</CardTitle>
                <CardDescription className="text-base">
                  Offer your skills and find work opportunities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start">
                    <span className="text-indigo-600 mr-2">✓</span>
                    Create your professional profile
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-600 mr-2">✓</span>
                    Showcase your skills and projects
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-600 mr-2">✓</span>
                    Get discovered by potential clients
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card 
              data-testid="select-hirer-card"
              className="cursor-pointer hover:shadow-2xl transition-all duration-300 border-2 hover:border-purple-500"
              onClick={() => setUserType('hirer')}
            >
              <CardHeader className="text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Building2 className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-2xl">I'm Looking to Hire</CardTitle>
                <CardDescription className="text-base">
                  Find skilled workers for your projects
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start">
                    <span className="text-purple-600 mr-2">✓</span>
                    Search for qualified professionals
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-600 mr-2">✓</span>
                    View ratings and reviews
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-600 mr-2">✓</span>
                    Connect directly with workers
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-8">
            <p className="text-gray-600">
              Already have an account?{" "}
              <button 
                data-testid="login-link"
                className="text-indigo-600 font-semibold hover:underline"
                onClick={() => navigate('/login')}
              >
                Login here
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center px-4">
      <Card className="max-w-md w-full shadow-2xl">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className={`bg-${userType === 'worker' ? 'indigo' : 'purple'}-100 w-16 h-16 rounded-full flex items-center justify-center`}>
              {userType === 'worker' ? 
                <UserCircle2 className="h-8 w-8 text-indigo-600" /> : 
                <Building2 className="h-8 w-8 text-purple-600" />
              }
            </div>
          </div>
          <CardTitle className="text-3xl">Create Account</CardTitle>
          <CardDescription>
            Sign up as a {userType === 'worker' ? 'Worker' : 'Hirer'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                data-testid="register-name-input"
                type="text"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                data-testid="register-email-input"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                data-testid="register-password-input"
                type="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
              />
            </div>
            {userType === 'worker' && (
              <div>
                <Label htmlFor="years_of_experience">Years of Experience</Label>
                <Input
                  id="years_of_experience"
                  data-testid="register-experience-input"
                  type="number"
                  step="0.5"
                  min="0"
                  placeholder="e.g., 2.5"
                  value={formData.years_of_experience}
                  onChange={(e) => setFormData({ ...formData, years_of_experience: e.target.value })}
                  required
                />
              </div>
            )}
            <div className="flex gap-3 pt-4">
              <Button
                data-testid="register-back-btn"
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => setUserType("")}
              >
                Back
              </Button>
              <Button
                data-testid="register-submit-btn"
                type="submit"
                className="flex-1"
                disabled={loading}
              >
                {loading ? "Creating..." : "Create Account"}
              </Button>
            </div>
          </form>
          <div className="text-center mt-6">
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <button 
                data-testid="login-link-form"
                className="text-indigo-600 font-semibold hover:underline"
                onClick={() => navigate('/login')}
              >
                Login here
              </button>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Register;
