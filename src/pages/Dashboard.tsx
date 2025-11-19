import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bell, Briefcase, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Post {
  id: string;
  title: string;
  category: string;
  content: string;
  link?: string;
  date: string;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [notifications] = useState([
    { id: 1, title: "New Job Posting", message: "A new software developer position has been posted", unread: true },
    { id: 2, title: "Bursary Deadline", message: "Applications close in 5 days for the Engineering bursary", unread: true },
    { id: 3, title: "Welcome!", message: "Welcome to Mkhondo Community Portal", unread: false }
  ]);

  useEffect(() => {
    const user = localStorage.getItem("currentUser");
    if (!user) {
      navigate("/login");
      return;
    }
    setCurrentUser(JSON.parse(user));

    // Load posts
    const storedPosts = localStorage.getItem("posts");
    if (storedPosts) {
      setPosts(JSON.parse(storedPosts));
    }
  }, [navigate]);

  if (!currentUser) return null;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, {currentUser.name}!</h1>
          <p className="text-muted-foreground">Here's what's happening in your community</p>
        </div>

        {/* Notifications Section */}
        <Card className="mb-8 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Bell className="w-5 h-5" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 rounded-lg border-l-4 transition-all hover:shadow-md ${
                  notification.unread
                    ? "bg-accent border-primary"
                    : "bg-card border-border"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-semibold mb-1">{notification.title}</h4>
                    <p className="text-sm text-muted-foreground">{notification.message}</p>
                  </div>
                  {notification.unread && (
                    <Badge variant="default" className="ml-2">New</Badge>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Posts Section */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Briefcase className="w-5 h-5" />
              Recent Opportunities
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {posts.length > 0 ? (
              posts.slice(0, 5).map((post) => (
                <div
                  key={post.id}
                  className="p-4 bg-card rounded-lg border-l-4 border-primary shadow-sm hover:shadow-md transition-all"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-lg">{post.title}</h3>
                    <Badge variant="secondary">{post.category}</Badge>
                  </div>
                  <p className="text-muted-foreground mb-3">{post.content}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      Posted: {new Date(post.date).toLocaleDateString()}
                    </span>
                    {post.link && (
                      <Button variant="link" size="sm" asChild>
                        <a href={post.link} target="_blank" rel="noopener noreferrer">
                          <FileText className="w-4 h-4 mr-1" />
                          View Details
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-muted-foreground py-8">
                No posts available yet. Check back soon for new opportunities!
              </p>
            )}
            
            <div className="pt-4 text-center">
              <Button onClick={() => navigate("/opportunities")} variant="outline">
                View All Opportunities
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
