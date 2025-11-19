import { useEffect, useState } from "react";
import Header from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Briefcase, GraduationCap, TrendingUp, FileText } from "lucide-react";

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      title: "Welcome to Mkhondo Community Portal",
      description: "Your gateway to opportunities, growth, and community connection",
      image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&h=450&fit=crop"
    },
    {
      title: "Find Your Dream Job",
      description: "Browse the latest job opportunities in your community",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1200&h=450&fit=crop"
    },
    {
      title: "Education & Bursaries",
      description: "Unlock educational opportunities and funding for your future",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&h=450&fit=crop"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Slider */}
      <div className="relative w-full max-w-7xl mx-auto mt-8 mb-12 overflow-hidden rounded-2xl shadow-2xl">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`relative transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0 absolute inset-0"
            }`}
          >
            <div className="relative h-[450px]">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30 flex items-center">
                <div className="container mx-auto px-8">
                  <div className="max-w-2xl">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                      {slide.title}
                    </h2>
                    <p className="text-xl text-white/90 mb-6">
                      {slide.description}
                    </p>
                    <Link to="/opportunities">
                      <Button size="lg" className="bg-primary hover:bg-primary/90">
                        Explore Opportunities
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? "bg-white w-8" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 pb-16">
        {/* About Section */}
        <Card className="mb-12 shadow-lg">
          <CardContent className="p-8">
            <h2 className="text-3xl font-semibold text-primary mb-4">About Mkhondo Community Portal</h2>
            <p className="text-foreground leading-relaxed mb-4">
              Welcome to the Mkhondo Community Portal, your trusted platform for discovering opportunities, 
              staying informed, and connecting with resources that empower our community.
            </p>
            <p className="text-foreground leading-relaxed">
              We are dedicated to bridging the gap between opportunities and the people of Mkhondo by 
              providing timely information on jobs, bursaries, tenders, business funding, and local news.
            </p>
          </CardContent>
        </Card>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            {
              icon: <Briefcase className="w-10 h-10 text-primary" />,
              title: "Job Opportunities",
              description: "Find employment opportunities tailored to your skills and interests"
            },
            {
              icon: <GraduationCap className="w-10 h-10 text-primary" />,
              title: "Education & Bursaries",
              description: "Access scholarships and educational funding programs"
            },
            {
              icon: <TrendingUp className="w-10 h-10 text-primary" />,
              title: "Business Funding",
              description: "Discover funding opportunities to grow your business"
            },
            {
              icon: <FileText className="w-10 h-10 text-primary" />,
              title: "Tenders & News",
              description: "Stay updated with local tenders and community news"
            }
          ].map((feature, index) => (
            <Card key={index} className="shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Services Section */}
        <Card className="mb-12 shadow-lg">
          <CardContent className="p-8">
            <h2 className="text-3xl font-semibold text-primary mb-6">What We Offer</h2>
            <ul className="space-y-3">
              {[
                "Job listings from various industries and sectors",
                "Bursary and scholarship information for students",
                "Educational resources and training opportunities",
                "Business funding and entrepreneurship support",
                "Government and private sector tender notices",
                "Community news and important announcements"
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <span className="text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <Card className="bg-primary text-primary-foreground shadow-xl">
          <CardContent className="p-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-lg mb-6 opacity-90">
              Join our community today and never miss an opportunity
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                  Create Account
                </Button>
              </Link>
              <Link to="/opportunities">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                  Browse Opportunities
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <footer className="bg-header text-header-foreground mt-16">
        <div className="container mx-auto px-4 py-8 text-center">
          <p>&copy; 2025 Mkhondo Community Portal. All rights reserved.</p>
          <p className="text-sm opacity-75 mt-2">Empowering communities, one opportunity at a time.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
