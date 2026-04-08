import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { creditCards } from "@/data/cards";
import { useToast } from "@/hooks/use-toast";
import { BarChart3, Users, FileCheck, Clock, XCircle, Search, LogOut } from "lucide-react";

const statusColor: Record<string, string> = {
  Pending: "bg-warning/10 text-warning",
  Approved: "bg-success/10 text-success",
  Rejected: "bg-destructive/10 text-destructive",
};

const AdminPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [apps, setApps] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedApp, setSelectedApp] = useState<any>(null);
  const [remark, setRemark] = useState("");

  useEffect(() => {
    const u = localStorage.getItem("user");
    if (!u) { navigate("/login"); return; }
    const user = JSON.parse(u);
    if (user.role !== "admin") { navigate("/"); return; }
    loadApps();
  }, [navigate]);

  const loadApps = () => {
    setApps(JSON.parse(localStorage.getItem("applications") || "[]"));
  };

  const updateStatus = (id: string, status: string) => {
    const updated = apps.map((a) =>
      a.id === id ? { ...a, status, remarks: remark || a.remarks } : a
    );
    localStorage.setItem("applications", JSON.stringify(updated));
    setApps(updated);
    setSelectedApp(null);
    setRemark("");
    toast({ title: `Application ${status}`, description: `Application ${id} has been ${status.toLowerCase()}` });
  };

  const filtered = apps.filter((a) => {
    const matchSearch = a.fullName?.toLowerCase().includes(search.toLowerCase()) || a.id?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || a.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const stats = {
    total: apps.length,
    approved: apps.filter((a) => a.status === "Approved").length,
    pending: apps.filter((a) => a.status === "Pending").length,
    rejected: apps.filter((a) => a.status === "Rejected").length,
  };

  const logout = () => { localStorage.removeItem("user"); navigate("/login"); };

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage credit card applications</p>
          </div>
          <Button variant="outline" onClick={logout} className="gap-2">
            <LogOut className="w-4 h-4" /> Logout
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total", value: stats.total, icon: BarChart3, color: "text-primary" },
            { label: "Approved", value: stats.approved, icon: FileCheck, color: "text-success" },
            { label: "Pending", value: stats.pending, icon: Clock, color: "text-warning" },
            { label: "Rejected", value: stats.rejected, icon: XCircle, color: "text-destructive" },
          ].map((s) => (
            <div key={s.label} className="glass-card p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">{s.label}</span>
                <s.icon className={`w-5 h-5 ${s.color}`} />
              </div>
              <div className="text-2xl font-bold">{s.value}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search by name or ID..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 bg-secondary border-border" />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px] bg-secondary border-border"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Approved">Approved</SelectItem>
              <SelectItem value="Rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Table */}
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left p-4 font-medium text-muted-foreground">ID</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Name</th>
                  <th className="text-left p-4 font-medium text-muted-foreground hidden md:table-cell">Card Type</th>
                  <th className="text-left p-4 font-medium text-muted-foreground hidden lg:table-cell">Date</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Status</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((app) => {
                  const card = creditCards.find((c) => c.id === app.cardType);
                  return (
                    <tr key={app.id} className="border-b border-border/30 hover:bg-secondary/50 transition-colors">
                      <td className="p-4 font-mono text-xs">{app.id}</td>
                      <td className="p-4">{app.fullName}</td>
                      <td className="p-4 hidden md:table-cell">{card?.name || "—"}</td>
                      <td className="p-4 hidden lg:table-cell text-muted-foreground">{new Date(app.date).toLocaleDateString()}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColor[app.status]}`}>{app.status}</span>
                      </td>
                      <td className="p-4">
                        <Button size="sm" variant="outline" className="text-xs" onClick={() => { setSelectedApp(app); setRemark(app.remarks || ""); }}>
                          Manage
                        </Button>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-muted-foreground">No applications found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detail Modal */}
        {selectedApp && (
          <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelectedApp(null)}>
            <div className="glass-card p-6 max-w-lg w-full max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <h2 className="text-xl font-bold mb-4">Application: {selectedApp.id}</h2>
              <div className="space-y-3 text-sm">
                {[
                  ["Name", selectedApp.fullName], ["Email", selectedApp.email], ["Phone", selectedApp.phone],
                  ["Occupation", selectedApp.occupation], ["Income", `₹${selectedApp.monthlyIncome}`],
                  ["Bank", selectedApp.bankName], ["Card", creditCards.find((c) => c.id === selectedApp.cardType)?.name],
                  ["Status", selectedApp.status],
                ].map(([l, v]) => (
                  <div key={l} className="flex justify-between">
                    <span className="text-muted-foreground">{l}</span>
                    <span className="font-medium">{v || "—"}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <label className="text-sm text-muted-foreground">Remarks</label>
                <Input value={remark} onChange={(e) => setRemark(e.target.value)} placeholder="Add remarks..." className="bg-secondary border-border mt-1" />
              </div>
              <div className="flex gap-2 mt-6">
                <Button className="flex-1 bg-success hover:bg-success/90" onClick={() => updateStatus(selectedApp.id, "Approved")}>Approve</Button>
                <Button className="flex-1" variant="destructive" onClick={() => updateStatus(selectedApp.id, "Rejected")}>Reject</Button>
                <Button className="flex-1" variant="outline" onClick={() => setSelectedApp(null)}>Close</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </PageLayout>
  );
};

export default AdminPage;
