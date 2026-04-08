import { useState } from "react";
import { Link } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UserPlus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const RegisterPage = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirmPassword: "", address: "" });
  const { toast } = useToast();

  const update = (key: string, value: string) => setForm((p) => ({ ...p, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.password || !form.confirmPassword) {
      toast({ title: "Validation Error", description: "Please fill all required fields", variant: "destructive" });
      return;
    }
    if (form.password !== form.confirmPassword) {
      toast({ title: "Password Mismatch", description: "Passwords do not match", variant: "destructive" });
      return;
    }
    if (form.password.length < 6) {
      toast({ title: "Weak Password", description: "Password must be at least 6 characters", variant: "destructive" });
      return;
    }
    localStorage.setItem("user", JSON.stringify({ email: form.email, role: "user", name: form.name }));
    toast({ title: "Registration Successful", description: "Welcome to CrestCard!" });
    window.location.href = "/account";
  };

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-16 flex justify-center">
        <div className="w-full max-w-lg">
          <div className="glass-card p-8">
            <div className="text-center mb-8">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <UserPlus className="w-7 h-7 text-primary" />
              </div>
              <h1 className="text-2xl font-bold">Create Account</h1>
              <p className="text-sm text-muted-foreground mt-1">Join CrestCard and start your journey</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label>Full Name *</Label>
                <Input placeholder="John Doe" value={form.name} onChange={(e) => update("name", e.target.value)} className="bg-secondary border-border mt-1" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>Email *</Label>
                  <Input type="email" placeholder="you@example.com" value={form.email} onChange={(e) => update("email", e.target.value)} className="bg-secondary border-border mt-1" />
                </div>
                <div>
                  <Label>Phone *</Label>
                  <Input type="tel" placeholder="+91 9876543210" value={form.phone} onChange={(e) => update("phone", e.target.value)} className="bg-secondary border-border mt-1" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>Password *</Label>
                  <Input type="password" placeholder="••••••••" value={form.password} onChange={(e) => update("password", e.target.value)} className="bg-secondary border-border mt-1" />
                </div>
                <div>
                  <Label>Confirm Password *</Label>
                  <Input type="password" placeholder="••••••••" value={form.confirmPassword} onChange={(e) => update("confirmPassword", e.target.value)} className="bg-secondary border-border mt-1" />
                </div>
              </div>
              <div>
                <Label>Address</Label>
                <Input placeholder="Your address" value={form.address} onChange={(e) => update("address", e.target.value)} className="bg-secondary border-border mt-1" />
              </div>
              <Button type="submit" className="w-full">Create Account</Button>
            </form>

            <p className="text-center text-sm text-muted-foreground mt-6">
              Already have an account?{" "}
              <Link to="/login" className="text-primary hover:underline">Login</Link>
            </p>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default RegisterPage;
