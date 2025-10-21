import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { API } from "@/App";
import { Briefcase, ArrowLeft, MessageSquare, Star, Image as ImageIcon, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const WorkerProfile = ({ user }) => {
  const { workerId } = useParams();
  const navigate = useNavigate();
  const [worker, setWorker] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showReviewDialog, setShowReviewDialog] = useState(false);
  const [reviewData, setReviewData] = useState({
    rating: 5,
    comment: ""
  });
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    fetchWorker();
    fetchReviews();
  }, [workerId]);

  const fetchWorker = async () => {
    try {
      const response = await axios.get(`${API}/workers/${workerId}`);
      setWorker(response.data);
    } catch (error) {
      toast.error("Failed to load worker profile");
      navigate(-1);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const response = await axios.get(`${API}/reviews/${workerId}`);
      setReviews(response.data);
    } catch (error) {
      console.error("Failed to load reviews");
    }
  };

  const handleSubmitReview = async () => {
    if (!reviewData.comment.trim()) {
      toast.error("Please add a comment");
      return;
    }

    try {
      await axios.post(`${API}/reviews`, {
        worker_id: workerId,
        rating: reviewData.rating,
        comment: reviewData.comment
      });
      toast.success("Review submitted successfully!");
      setShowReviewDialog(false);
      setReviewData({ rating: 5, comment: "" });
      fetchReviews();
      fetchWorker();
    } catch (error) {
      toast.error(error.response?.data?.detail || "Failed to submit review");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!worker) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Button data-testid="back-btn" variant="ghost" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <Briefcase className="h-7 w-7 text-indigo-600" />
          <span className="text-xl font-bold text-gray-900">WorkHub</span>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8" data-testid="worker-profile-page">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Profile */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-3xl mb-2">{worker.name}</CardTitle>
                    <p className="text-gray-600">{worker.email}</p>
                    <p className="text-gray-600 mt-1">{worker.location}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 justify-end mb-2">
                      <Star className="h-6 w-6 text-yellow-500 fill-yellow-500" />
                      <span className="text-2xl font-bold">{worker.average_rating.toFixed(1)}</span>
                    </div>
                    <p className="text-sm text-gray-500">{worker.total_reviews} reviews</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg mb-2">About</h3>
                  <p className="text-gray-700">{worker.bio || "No bio provided"}</p>
                </div>

                {worker.years_of_experience > 0 && (
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Experience</h3>
                    <p className="text-gray-700 text-xl font-semibold text-indigo-600">
                      {worker.years_of_experience} years
                    </p>
                  </div>
                )}

                {worker.work_industry && (
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Industry</h3>
                    <Badge variant="secondary" className="text-base px-4 py-1">{worker.work_industry}</Badge>
                  </div>
                )}

                <div>
                  <h3 className="font-semibold text-lg mb-2">Categories</h3>
                  <div className="flex flex-wrap gap-2">
                    {worker.categories.map((cat) => (
                      <Badge key={cat} variant="default" className="text-sm px-3 py-1">{cat}</Badge>
                    ))}
                  </div>
                </div>

                {worker.skills.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {worker.skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-sm px-3 py-1">{skill}</Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h3 className="font-semibold text-lg mb-2">Rates</h3>
                  <div className="flex gap-6">
                    {worker.hourly_rate && (
                      <div>
                        <p className="text-gray-500 text-sm">Hourly Rate</p>
                        <p className="text-2xl font-bold text-indigo-600">${worker.hourly_rate}/hr</p>
                      </div>
                    )}
                    {worker.daily_rate && (
                      <div>
                        <p className="text-gray-500 text-sm">Daily Rate</p>
                        <p className="text-2xl font-bold text-indigo-600">${worker.daily_rate}/day</p>
                      </div>
                    )}
                    {!worker.hourly_rate && !worker.daily_rate && (
                      <p className="text-gray-500">Rates not specified</p>
                    )}
                  </div>
                </div>

                {worker.projects && worker.projects.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-lg mb-3">Project Portfolio</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      {worker.projects.map((project, index) => (
                        <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                          {project.images && project.images.length > 0 && (
                            <div 
                              className="relative h-48 bg-gray-200 cursor-pointer"
                              onClick={() => setSelectedImage(project.images[0])}
                            >
                              <img 
                                src={`${process.env.REACT_APP_BACKEND_URL}/uploads/projects/${project.images[0]}`}
                                alt={project.title}
                                className="w-full h-full object-cover"
                              />
                              {project.images.length > 1 && (
                                <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                                  <ImageIcon className="inline h-3 w-3 mr-1" />
                                  {project.images.length} photos
                                </div>
                              )}
                            </div>
                          )}
                          <CardContent className="p-4">
                            <h4 className="font-semibold text-lg mb-2">{project.title}</h4>
                            <p className="text-gray-700 text-sm mb-2">{project.description}</p>
                            {project.completed_at && (
                              <p className="text-xs text-gray-500">Completed: {project.completed_at}</p>
                            )}
                            {project.images && project.images.length > 1 && (
                              <div className="mt-3 grid grid-cols-4 gap-1">
                                {project.images.slice(1, 5).map((image, imgIdx) => (
                                  <img
                                    key={imgIdx}
                                    src={`${process.env.REACT_APP_BACKEND_URL}/uploads/projects/${image}`}
                                    alt={`${project.title} ${imgIdx + 2}`}
                                    className="w-full h-16 object-cover rounded cursor-pointer hover:opacity-80"
                                    onClick={() => setSelectedImage(image)}
                                  />
                                ))}
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Reviews Section */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Reviews ({reviews.length})</CardTitle>
                  {user.user_type === 'hirer' && (
                    <Dialog open={showReviewDialog} onOpenChange={setShowReviewDialog}>
                      <DialogTrigger asChild>
                        <Button data-testid="leave-review-btn">
                          <Star className="h-4 w-4 mr-2" />
                          Leave Review
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Leave a Review</DialogTitle>
                          <DialogDescription>
                            Share your experience working with {worker.name}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <label className="text-sm font-medium">Rating</label>
                            <Select value={reviewData.rating.toString()} onValueChange={(val) => setReviewData({ ...reviewData, rating: parseInt(val) })}>
                              <SelectTrigger data-testid="review-rating-select">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="5">5 - Excellent</SelectItem>
                                <SelectItem value="4">4 - Good</SelectItem>
                                <SelectItem value="3">3 - Average</SelectItem>
                                <SelectItem value="2">2 - Below Average</SelectItem>
                                <SelectItem value="1">1 - Poor</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <label className="text-sm font-medium">Comment</label>
                            <Textarea
                              data-testid="review-comment-input"
                              placeholder="Share your experience..."
                              value={reviewData.comment}
                              onChange={(e) => setReviewData({ ...reviewData, comment: e.target.value })}
                              rows={4}
                            />
                          </div>
                          <Button data-testid="submit-review-btn" onClick={handleSubmitReview} className="w-full">
                            Submit Review
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {reviews.length > 0 ? (
                  <div className="space-y-4">
                    {reviews.map((review) => (
                      <div key={review.id} className="border-b pb-4 last:border-0">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-5 w-5 ${i < review.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`}
                              />
                            ))}
                          </div>
                          <span className="font-semibold">{review.hirer_name}</span>
                        </div>
                        <p className="text-gray-700">{review.comment}</p>
                        <p className="text-sm text-gray-400 mt-1">
                          {new Date(review.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">No reviews yet</p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  data-testid="send-message-btn"
                  onClick={() => navigate(`/messages/${workerId}`)} 
                  className="w-full"
                >
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Image Lightbox */}
      {selectedImage && (
        <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Project Image</DialogTitle>
            </DialogHeader>
            <div className="relative">
              <img
                src={`${process.env.REACT_APP_BACKEND_URL}/uploads/projects/${selectedImage}`}
                alt="Project"
                className="w-full h-auto rounded-lg"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-2 right-2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default WorkerProfile;
