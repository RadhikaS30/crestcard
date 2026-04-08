import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { User, FileText, Building, CreditCard, LogOut, Clock } from "lucide-react";
import { creditCards } from "@/data/cards";

const statusColor: Record<string, string> = {
  Pending: "bg-warning/10 text-warning",
  Approved: "bg-success/10 text-success",
  Rejected: "bg-destructive/10 text-destructive",
};

const AccountPage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [apps, setApps] = useState<any[]>([]);

  useEffect(() => {
    const u = localStorage.getItem("user");
    if (!u) { navigate("/login"); return; }
    setUser(JSON.parse(u));
    const allApps = JSON.parse(localStorage.getItem("applications") || "[]");
    setApps(allApps);
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user) return null;

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">My Dashboard</h1>
            <p className="text-muted-foreground">Welcome, {user.name}</p>
          </div>
          <Button variant="outline" onClick={logout} className="gap-2">
            <LogOut className="w-4 h-4" /> Logout
          </Button>
        </div>

        {/* Profile */}
        <div className="glass-card p-6 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="w-7 h-7 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold text-lg">{user.name}</h2>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
          </div>
        </div>

        {/* Applications */}
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary" /> My Applications
        </h2>

        {apps.length === 0 ? (
          <div className="glass-card p-8 text-center">
            <Clock className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground mb-4">No applications yet</p>
            <Link to="/apply"><Button>Apply Now</Button></Link>
          </div>
        ) : (
          <div className="space-y-4">
            {apps.map((app: any) => {
              const card = creditCards.find((c) => c.id === app.cardType);
              return (
                <div key={app.id} className="glass-card p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="text-3xl">{card?.icon || "💳"}</div>
                      <div>
                        <div className="font-semibold">{card?.name || "Credit Card"}</div>
                        <div className="text-xs text-muted-foreground">ID: {app.id}</div>
                        <div className="text-xs text-muted-foreground">{new Date(app.date).toLocaleDateString()}</div>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColor[app.status] || ""}`}>
                      {app.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 pt-4 border-t border-border/50 text-sm">
                    <div><span className="text-muted-foreground block text-xs">Name</span>{app.fullName}</div>
                    <div><span className="text-muted-foreground block text-xs">Income</span>₹{app.monthlyIncome}</div>
                    <div><span className="text-muted-foreground block text-xs">Bank</span>{app.bankName}</div>
                    <div><span className="text-muted-foreground block text-xs">Occupation</span>{app.occupation}</div>
                  </div>
                  {app.remarks && (
                    <div className="mt-3 p-3 bg-secondary/50 rounded-lg text-sm">
                      <span className="text-muted-foreground text-xs">Remarks:</span> {app.remarks}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </PageLayout>
  );
};

export default AccountPage;
