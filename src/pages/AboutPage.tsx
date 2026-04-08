import PageLayout from "@/components/layout/PageLayout";
import { Shield, Users, Lightbulb, Heart, Target, Eye } from "lucide-react";

const values = [
  { icon: Shield, title: "Security", desc: "Bank-grade encryption and fraud protection for every transaction" },
  { icon: Users, title: "Customer First", desc: "Our customers are at the heart of every decision we make" },
  { icon: Lightbulb, title: "Innovation", desc: "Continuously evolving with cutting-edge fintech solutions" },
  { icon: Heart, title: "Social Responsibility", desc: "Committed to financial literacy and community development" },
];

const leaders = [
  { name: "Arjun Mehta", role: "CEO & Founder", emoji: "👨‍💼" },
  { name: "Priya Sharma", role: "Chief Technology Officer", emoji: "👩‍💻" },
  { name: "Rajesh Patel", role: "Chief Financial Officer", emoji: "👨‍💼" },
  { name: "Ananya Gupta", role: "Head of Product", emoji: "👩‍💼" },
];

const AboutPage = () => (
  <PageLayout>
    <div className="container mx-auto px-4 py-12">
      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          About <span className="gradient-text">CrestCard</span>
        </h1>
        <p className="text-muted-foreground text-lg">
          Empowering millions with smart financial solutions since 2018
        </p>
      </div>

      {/* Who We Are */}
      <section className="glass-card p-8 mb-12">
        <h2 className="text-2xl font-bold mb-4">Who We Are</h2>
        <p className="text-muted-foreground leading-relaxed">
          CrestCard is a leading digital-first credit card platform dedicated to making credit accessible, 
          transparent, and rewarding. Founded in 2018, we've grown to serve over 2 million customers 
          across India with a diverse portfolio of credit cards tailored to every lifestyle and financial need.
        </p>
      </section>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="glass-card p-8">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
            <Target className="w-6 h-6 text-primary" />
          </div>
          <h3 className="text-xl font-bold mb-3">Our Mission</h3>
          <p className="text-muted-foreground leading-relaxed">
            To democratize access to credit by offering smart, transparent, and rewarding financial 
            products that empower individuals and businesses to achieve their goals.
          </p>
        </div>
        <div className="glass-card p-8">
          <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
            <Eye className="w-6 h-6 text-accent" />
          </div>
          <h3 className="text-xl font-bold mb-3">Our Vision</h3>
          <p className="text-muted-foreground leading-relaxed">
            To become the most trusted and innovative credit card platform in Asia, setting new standards 
            in customer experience, security, and financial inclusion.
          </p>
        </div>
      </div>

      {/* Core Values */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-center mb-8">Our Core Values</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <div key={i} className="glass-card p-6 text-center hover-lift">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <v.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">{v.title}</h3>
              <p className="text-xs text-muted-foreground">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership */}
      <section>
        <h2 className="text-2xl font-bold text-center mb-8">Leadership Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {leaders.map((l, i) => (
            <div key={i} className="glass-card p-6 text-center hover-lift">
              <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4 text-3xl">
                {l.emoji}
              </div>
              <h3 className="font-semibold">{l.name}</h3>
              <p className="text-sm text-muted-foreground">{l.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  </PageLayout>
);

export default AboutPage;
