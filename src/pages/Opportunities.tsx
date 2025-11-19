import { useEffect, useState } from "react";
import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

interface Post {
  id: string;
  title: string;
  category: string;
  content: string;
  link?: string;
  date: string;
}

const Opportunities = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    const storedPosts = localStorage.getItem("posts");
    if (storedPosts) {
      const parsedPosts = JSON.parse(storedPosts);
      setPosts(parsedPosts);
      setFilteredPosts(parsedPosts);
    }
  }, []);

  useEffect(() => {
    if (selectedCategory === "all") {
      setFilteredPosts(posts);
    } else {
      setFilteredPosts(posts.filter((post) => post.category === selectedCategory));
    }
  }, [selectedCategory, posts]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Community Opportunities</h1>
          <p className="text-muted-foreground">
            Browse the latest jobs, bursaries, funding, and opportunities in Mkhondo
          </p>
        </div>

        {/* Reference Links */}
        <Card className="mb-8 shadow-lg bg-accent/50">
          <CardHeader>
            <CardTitle className="text-lg">External Resources</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <a
              href="https://za.indeed.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-primary hover:underline font-medium"
            >
              <ExternalLink className="w-4 h-4" />
              Jobseeker Resource Link 1 - Indeed South Africa
            </a>
            <a
              href="https://www.gov.za/issues/finding-job-0"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-primary hover:underline font-medium"
            >
              <ExternalLink className="w-4 h-4" />
              Jobseeker Resource Link 2 - Government Jobs Portal
            </a>
          </CardContent>
        </Card>

        {/* Filter */}
        <Card className="mb-8 shadow-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <label className="font-medium">Filter by Category:</label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="job">Jobs</SelectItem>
                  <SelectItem value="bursary">Bursaries</SelectItem>
                  <SelectItem value="education">Education</SelectItem>
                  <SelectItem value="funding">Business Funding</SelectItem>
                  <SelectItem value="tender">Tenders</SelectItem>
                  <SelectItem value="news">Local News</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Posts List */}
        <div className="space-y-4">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => (
              <Card key={post.id} className="shadow-md hover:shadow-lg transition-all">
                <CardContent className="p-6 border-l-4 border-primary">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-semibold">{post.title}</h3>
                    <Badge variant="secondary" className="ml-2">
                      {post.category}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{post.content}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Posted: {new Date(post.date).toLocaleDateString()}
                    </span>
                    {post.link && (
                      <Button variant="link" asChild>
                        <a href={post.link} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          View Details
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="shadow-md">
              <CardContent className="p-12 text-center">
                <p className="text-muted-foreground text-lg">
                  {selectedCategory === "all"
                    ? "No opportunities available yet. Check back soon!"
                    : `No ${selectedCategory} opportunities available at the moment.`}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-header text-header-foreground mt-16">
        <div className="container mx-auto px-4 py-8 text-center">
          <p>&copy; 2025 Mkhondo Community Portal. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Opportunities;
