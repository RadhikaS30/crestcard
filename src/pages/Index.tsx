import { Link } from "react-router-dom";
import { ArrowRight, Shield, Zap, Gift, TrendingUp, CreditCard, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageLayout from "@/components/layout/PageLayout";
import { creditCards } from "@/data/cards";

const features = [
  { icon: Shield, title: "Bank-Grade Security", desc: "256-bit encryption and fraud monitoring" },
  { icon: Zap, title: "Instant Approval", desc: "Get approved in as fast as 60 seconds" },
  { icon: Gift, title: "Rewarding Benefits", desc: "Earn points on every transaction" },
  { icon: TrendingUp, title: "Build Credit", desc: "Improve your credit score responsibly" },
];

const Home = () => (
  <PageLayout>
    {/* Hero */}
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/5" />
      <div className="container mx-auto px-4 py-20 md:py-32 relative">
        <div className="max-w-3xl mx-auto text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Star className="w-4 h-4" /> Rated #1 Credit Card Platform
          </div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Exclusive Benefits,{" "}
            <span className="gradient-text">Rewards</span> and{" "}
            <span className="gradient-gold-text">Offers</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            Discover the perfect credit card for your lifestyle. From cashback to travel rewards, 
            find cards that work as hard as you do.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/apply">
              <Button size="lg" className="gap-2 px-8">
                Apply Now <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link to="/cards">
              <Button size="lg" variant="outline" className="px-8">
                Explore Cards
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>

    {/* Features */}
    <section className="container mx-auto px-4 py-16">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
        Why Choose <span className="gradient-text">CrestCard</span>?
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f, i) => (
          <div key={i} className="glass-card p-6 hover-lift" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <f.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">{f.title}</h3>
            <p className="text-sm text-muted-foreground">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Popular Cards */}
    <section className="container mx-auto px-4 py-16">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">Popular Cards</h2>
      <p className="text-muted-foreground text-center mb-12 max-w-lg mx-auto">
        Choose from our most popular credit cards designed for every need
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {creditCards.slice(0, 4).map((card) => (
          <div key={card.id} className="glass-card overflow-hidden hover-lift group">
            <div className={`h-32 bg-gradient-to-br ${card.gradient} flex items-center justify-center text-4xl`}>
              {card.icon}
            </div>
            <div className="p-5">
              <h3 className="font-semibold mb-1">{card.name}</h3>
              <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{card.tagline}</p>
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                <span>Fee: {card.joiningFee}</span>
                <span>{card.minIncome}</span>
              </div>
              <div className="flex gap-2">
                <Link to={`/cards/${card.slug}`} className="flex-1">
                  <Button variant="outline" size="sm" className="w-full text-xs">Details</Button>
                </Link>
                <Link to="/apply" className="flex-1">
                  <Button size="sm" className="w-full text-xs">Apply</Button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-8">
        <Link to="/cards">
          <Button variant="outline" className="gap-2">
            View All Cards <CreditCard className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    </section>
  </PageLayout>
);

export default Home;
