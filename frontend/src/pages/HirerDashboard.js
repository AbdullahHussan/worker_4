import { useState, useEffect } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { API } from "@/App";
import { useNavigate } from "react-router-dom";
import { Briefcase, LogOut, MessageSquare, Star, Search, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const HirerDashboard = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [workers, setWorkers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProfile, setEditingProfile] = useState(false);
  const [conversations, setConversations] = useState([]);
  const [searchFilters, setSearchFilters] = useState({
    category: "all",
    location: "",
    min_rate: "",
    max_rate: ""
  });
  const [showSearch, setShowSearch] = useState(false);
  
  const [profileData, setProfileData] = useState({
    looking_for: [],
    location: "",
    budget_min: "",
    budget_max: "",
    description: ""
  });

  useEffect(() => {
    fetchProfile();
    fetchCategories();
    fetchWorkersFeed();
    fetchConversations();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axios.get(`${API}/hirers/profile`);
      setProfile(response.data);
      setProfileData({
        looking_for: response.data.looking_for || [],
        location: response.data.location || "",
        budget_min: response.data.budget_min || "",
        budget_max: response.data.budget_max || "",
        description: response.data.description || ""
      });
    } catch (error) {
      toast.error("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API}/categories`);
      setCategories(response.data.categories);
    } catch (error) {
      console.error("Failed to load categories");
    }
  };

  const fetchWorkersFeed = async () => {
    try {
      const response = await axios.get(`${API}/workers/feed/list`);
      setWorkers(response.data);
    } catch (error) {
      toast.error("Failed to load workers");
    }
  };

  const fetchConversations = async () => {
    try {
      const response = await axios.get(`${API}/messages/conversations/list`);
      setConversations(response.data);
    } catch (error) {
      console.error("Failed to load conversations");
    }
  };

  const handleSearchWorkers = async () => {
    try {
      const params = new URLSearchParams();
      if (searchFilters.category && searchFilters.category !== 'all') params.append('category', searchFilters.category);
      if (searchFilters.location) params.append('location', searchFilters.location);
      if (searchFilters.min_rate) params.append('min_rate', searchFilters.min_rate);
      if (searchFilters.max_rate) params.append('max_rate', searchFilters.max_rate);
      
      const response = await axios.get(`${API}/workers/search/list?${params.toString()}`);
      setWorkers(response.data);
      setShowSearch(false);
      toast.success(`Found ${response.data.length} workers`);
    } catch (error) {
      toast.error("Search failed");
    }
  };

  const handleSaveProfile = async () => {
    try {
      const updateData = {
        ...profileData,
        budget_min: profileData.budget_min ? parseFloat(profileData.budget_min) : null,
        budget_max: profileData.budget_max ? parseFloat(profileData.budget_max) : null
      };
      await axios.put(`${API}/hirers/profile`, updateData);
      toast.success("Profile updated successfully!");
      setEditingProfile(false);
      fetchProfile();
    } catch (error) {
      toast.error("Failed to update profile");
    }
  };

  const addLookingFor = (category) => {
    if (!profileData.looking_for.includes(category)) {
      setProfileData({ ...profileData, looking_for: [...profileData.looking_for, category] });
    }
  };

  const removeLookingFor = (category) => {
    setProfileData({ ...profileData, looking_for: profileData.looking_for.filter(c => c !== category) });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Briefcase className="h-7 w-7 text-purple-600" />
            <span className="text-xl font-bold text-gray-900">WorkHub</span>
          </div>
          <div className="flex items-center gap-4">
            <Button 
              data-testid="messages-nav-btn"
              variant="ghost" 
              onClick={() => navigate('/messages/' + conversations[0]?.user?.id)}
              disabled={conversations.length === 0}
            >
              <MessageSquare className="h-5 w-5 mr-2" />
              Messages
              {conversations.filter(c => c.unread > 0).length > 0 && (
                <Badge className="ml-2" variant="destructive">
                  {conversations.filter(c => c.unread > 0).length}
                </Badge>
              )}
            </Button>
            <span className="text-sm text-gray-700">{user.name}</span>
            <Button data-testid="logout-btn" variant="outline" onClick={onLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8" data-testid="hirer-dashboard">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Card */}
            <Card>
              <CardHeader>
                <CardTitle>Your Profile</CardTitle>
                <CardDescription>What you're looking for</CardDescription>
              </CardHeader>
              <CardContent>
                {editingProfile ? (
                  <div className="space-y-4">
                    <div>
                      <Label>Looking For</Label>
                      <div className="flex flex-wrap gap-2 mb-2">
                        {profileData.looking_for.map((cat) => (
                          <Badge key={cat} variant="default">
                            {cat}
                            <button 
                              onClick={() => removeLookingFor(cat)} 
                              className="ml-1 text-white hover:text-red-200"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        ))}
                      </div>
                      <Select onValueChange={addLookingFor}>
                        <SelectTrigger data-testid="select-looking-for">
                          <SelectValue placeholder="Add category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.filter(c => !profileData.looking_for.includes(c)).map((cat) => (
                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Location</Label>
                      <Input
                        data-testid="profile-location-input"
                        placeholder="City, Country"
                        value={profileData.location}
                        onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Budget Range ($)</Label>
                      <div className="flex gap-2">
                        <Input
                          data-testid="budget-min-input"
                          type="number"
                          placeholder="Min"
                          value={profileData.budget_min}
                          onChange={(e) => setProfileData({ ...profileData, budget_min: e.target.value })}
                        />
                        <Input
                          data-testid="budget-max-input"
                          type="number"
                          placeholder="Max"
                          value={profileData.budget_max}
                          onChange={(e) => setProfileData({ ...profileData, budget_max: e.target.value })}
                        />
                      </div>
                    </div>
                    <div>
                      <Label>Description</Label>
                      <Textarea
                        data-testid="profile-description-input"
                        placeholder="Tell workers about your needs..."
                        value={profileData.description}
                        onChange={(e) => setProfileData({ ...profileData, description: e.target.value })}
                        rows={3}
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button data-testid="cancel-profile-edit" variant="outline" onClick={() => setEditingProfile(false)} size="sm">
                        Cancel
                      </Button>
                      <Button data-testid="save-profile-btn" onClick={handleSaveProfile} size="sm">
                        Save
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Looking For:</p>
                      <div className="flex flex-wrap gap-1">
                        {profile.looking_for.length > 0 ? (
                          profile.looking_for.map((cat) => (
                            <Badge key={cat} variant="secondary" className="text-xs">{cat}</Badge>
                          ))
                        ) : (
                          <span className="text-sm text-gray-500">Not specified</span>
                        )}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Location:</p>
                      <p className="text-sm">{profile.location || "Not specified"}</p>
                    </div>
                    <Button data-testid="edit-profile-btn" onClick={() => setEditingProfile(true)} size="sm" className="w-full">
                      Edit Profile
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Search/Filter */}
            <Card>
              <CardHeader>
                <CardTitle>Search Workers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <Label>Category</Label>
                    <Select value={searchFilters.category} onValueChange={(val) => setSearchFilters({ ...searchFilters, category: val })}>
                      <SelectTrigger data-testid="search-category-select">
                        <SelectValue placeholder="All categories" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All categories</SelectItem>
                        {categories.map((cat) => (
                          <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Location</Label>
                    <Input
                      data-testid="search-location-input"
                      placeholder="City, Country"
                      value={searchFilters.location}
                      onChange={(e) => setSearchFilters({ ...searchFilters, location: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>Rate Range ($)</Label>
                    <div className="flex gap-2">
                      <Input
                        data-testid="search-min-rate-input"
                        type="number"
                        placeholder="Min"
                        value={searchFilters.min_rate}
                        onChange={(e) => setSearchFilters({ ...searchFilters, min_rate: e.target.value })}
                      />
                      <Input
                        data-testid="search-max-rate-input"
                        type="number"
                        placeholder="Max"
                        value={searchFilters.max_rate}
                        onChange={(e) => setSearchFilters({ ...searchFilters, max_rate: e.target.value })}
                      />
                    </div>
                  </div>
                  <Button data-testid="search-workers-btn" onClick={handleSearchWorkers} className="w-full">
                    <Search className="h-4 w-4 mr-2" />
                    Search
                  </Button>
                  <Button data-testid="reset-feed-btn" variant="outline" onClick={fetchWorkersFeed} className="w-full">
                    Reset to Feed
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content - Workers Grid */}
          <div className="lg:col-span-3">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Available Workers</h2>
            
            {workers.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-gray-500">No workers found matching your criteria</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {workers.map((worker) => (
                  <Card key={worker.user_id} data-testid={`worker-card-${worker.user_id}`} className="hover:shadow-xl transition-shadow">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-xl">{worker.name}</CardTitle>
                          <CardDescription>{worker.location}</CardDescription>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                          <span className="font-semibold">{worker.average_rating.toFixed(1)}</span>
                          <span className="text-sm text-gray-500">({worker.total_reviews})</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-700">{worker.bio || "No bio provided"}</p>
                      
                      {worker.years_of_experience > 0 && (
                        <div className="flex items-center gap-2 text-sm">
                          <span className="font-semibold text-indigo-600">Experience:</span>
                          <span className="text-gray-700">{worker.years_of_experience} years</span>
                        </div>
                      )}
                      
                      <div>
                        <p className="text-sm font-semibold text-gray-700 mb-1">Categories:</p>
                        <div className="flex flex-wrap gap-1">
                          {worker.categories.map((cat) => (
                            <Badge key={cat} variant="default" className="text-xs">{cat}</Badge>
                          ))}
                        </div>
                      </div>

                      {worker.skills.length > 0 && (
                        <div>
                          <p className="text-sm font-semibold text-gray-700 mb-1">Skills:</p>
                          <div className="flex flex-wrap gap-1">
                            {worker.skills.slice(0, 5).map((skill) => (
                              <Badge key={skill} variant="secondary" className="text-xs">{skill}</Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex gap-4 text-sm">
                        {worker.hourly_rate && (
                          <div>
                            <span className="text-gray-500">Hourly:</span>
                            <span className="font-semibold ml-1">${worker.hourly_rate}/hr</span>
                          </div>
                        )}
                        {worker.daily_rate && (
                          <div>
                            <span className="text-gray-500">Daily:</span>
                            <span className="font-semibold ml-1">${worker.daily_rate}/day</span>
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2 pt-2">
                        <Button 
                          data-testid={`view-profile-${worker.user_id}`}
                          onClick={() => navigate(`/worker/${worker.user_id}`)} 
                          className="flex-1"
                        >
                          View Profile
                        </Button>
                        <Button 
                          data-testid={`message-worker-${worker.user_id}`}
                          onClick={() => navigate(`/messages/${worker.user_id}`)} 
                          variant="outline"
                        >
                          <MessageSquare className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HirerDashboard;
