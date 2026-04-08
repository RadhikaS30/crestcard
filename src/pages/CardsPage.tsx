import { Link } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import { creditCards } from "@/data/cards";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";

const CardsPage = () => {
  const [search, setSearch] = useState("");
  const filtered = creditCards.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.tagline.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Our <span className="gradient-text">Credit Cards</span>
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto mb-8">
            Find the perfect card that matches your lifestyle and spending habits
          </p>
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search cards..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-secondary border-border"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((card) => (
            <div key={card.id} className="glass-card overflow-hidden hover-lift group">
              <div className={`h-36 bg-gradient-to-br ${card.gradient} flex items-center justify-center text-5xl relative`}>
                {card.icon}
                <div className="absolute bottom-3 left-4 right-4">
                  <div className="text-xs font-medium opacity-80">CrestCard</div>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-semibold mb-1">{card.name}</h3>
                <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{card.tagline}</p>
                <ul className="space-y-1 mb-4">
                  {card.benefits.slice(0, 2).map((b, i) => (
                    <li key={i} className="text-xs text-muted-foreground flex items-start gap-1.5">
                      <span className="text-primary mt-0.5">•</span> {b}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-4 pb-4 border-b border-border/50">
                  <span>Joining: {card.joiningFee}</span>
                  <span>Annual: {card.annualFee}</span>
                </div>
                <div className="flex gap-2">
                  <Link to={`/cards/${card.slug}`} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full text-xs">View Details</Button>
                  </Link>
                  <Link to="/apply" className="flex-1">
                    <Button size="sm" className="w-full text-xs">Apply Now</Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            No cards found matching "{search}"
          </div>
        )}
      </div>
    </PageLayout>
  );
};

export default CardsPage;
