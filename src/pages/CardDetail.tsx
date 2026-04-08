import { useParams, Link } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import { getCardBySlug } from "@/data/cards";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Check, IndianRupee } from "lucide-react";

const CardDetail = () => {
  const { slug } = useParams();
  const card = getCardBySlug(slug || "");

  if (!card) {
    return (
      <PageLayout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Card Not Found</h1>
          <Link to="/cards"><Button variant="outline">Back to Cards</Button></Link>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        <Link to="/cards" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Cards
        </Link>

        {/* Hero */}
        <div className="glass-card overflow-hidden mb-8">
          <div className={`h-48 md:h-56 bg-gradient-to-br ${card.gradient} flex items-center justify-center relative`}>
            <span className="text-7xl">{card.icon}</span>
            <div className="absolute bottom-4 left-6">
              <h1 className="text-2xl md:text-3xl font-bold">{card.name}</h1>
              <p className="text-sm opacity-80">{card.tagline}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            <section className="glass-card p-6">
              <h2 className="text-xl font-semibold mb-4">Key Benefits</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {card.benefits.map((b, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                    <span className="text-sm text-muted-foreground">{b}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="glass-card p-6">
              <h2 className="text-xl font-semibold mb-4">Features</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {card.features.map((f, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <span className="text-sm text-muted-foreground">{f}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="glass-card p-6">
              <h2 className="text-xl font-semibold mb-4">Eligibility</h2>
              <ul className="space-y-2">
                {card.eligibility.map((e, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-primary">•</span> {e}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="glass-card p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <IndianRupee className="w-4 h-4 text-primary" /> Fees & Charges
              </h3>
              <div className="space-y-3">
                {card.feesAndCharges.map((f, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{f.label}</span>
                    <span className="font-medium">{f.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="font-semibold mb-2">Min. Income</h3>
              <p className="text-2xl font-bold gradient-text">{card.minIncome}</p>
            </div>

            <Link to="/apply">
              <Button size="lg" className="w-full">Apply for this Card</Button>
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default CardDetail;
