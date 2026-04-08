import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { creditCards } from "@/data/cards";
import { useToast } from "@/hooks/use-toast";
import { ChevronLeft, ChevronRight, Send } from "lucide-react";

const steps = ["Personal Details", "Employment", "Bank Details", "Card Selection", "Review & Submit"];

const ApplyPage = () => {
  const [step, setStep] = useState(0);
  const { toast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "", fatherName: "", motherName: "", dob: "", gender: "", maritalStatus: "",
    nationality: "Indian", aadhaar: "", pan: "", phone: "", email: "", address: "",
    occupation: "", company: "", monthlyIncome: "", workExperience: "",
    bankName: "", accountType: "", accountNumber: "", ifsc: "",
    cardType: "",
  });

  const u = (key: string, value: string) => setForm((p) => ({ ...p, [key]: value }));

  const validateStep = () => {
    if (step === 0 && (!form.fullName || !form.dob || !form.phone || !form.email)) {
      toast({ title: "Missing Fields", description: "Please fill required personal details", variant: "destructive" });
      return false;
    }
    if (step === 1 && (!form.occupation || !form.monthlyIncome)) {
      toast({ title: "Missing Fields", description: "Please fill employment details", variant: "destructive" });
      return false;
    }
    if (step === 2 && (!form.bankName || !form.accountNumber)) {
      toast({ title: "Missing Fields", description: "Please fill bank details", variant: "destructive" });
      return false;
    }
    if (step === 3 && !form.cardType) {
      toast({ title: "Missing Selection", description: "Please select a card type", variant: "destructive" });
      return false;
    }
    return true;
  };

  const next = () => { if (validateStep()) setStep((s) => Math.min(s + 1, steps.length - 1)); };
  const prev = () => setStep((s) => Math.max(s - 1, 0));

  const submit = () => {
    const appId = "CC-" + Date.now().toString(36).toUpperCase();
    const apps = JSON.parse(localStorage.getItem("applications") || "[]");
    apps.push({ ...form, id: appId, status: "Pending", date: new Date().toISOString(), remarks: "" });
    localStorage.setItem("applications", JSON.stringify(apps));
    navigate("/success", { state: { appId } });
  };

  const inputCls = "bg-secondary border-border mt-1";

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <h1 className="text-3xl font-bold text-center mb-2">Apply for a <span className="gradient-text">Credit Card</span></h1>
        <p className="text-center text-muted-foreground mb-8">Complete the form to submit your application</p>

        {/* Stepper */}
        <div className="flex items-center justify-between mb-10 overflow-x-auto pb-2">
          {steps.map((s, i) => (
            <div key={i} className="flex items-center gap-2 shrink-0">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                i <= step ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
              }`}>{i + 1}</div>
              <span className={`text-xs hidden sm:block ${i <= step ? "text-foreground" : "text-muted-foreground"}`}>{s}</span>
              {i < steps.length - 1 && <div className={`w-8 h-px ${i < step ? "bg-primary" : "bg-border"}`} />}
            </div>
          ))}
        </div>

        <div className="glass-card p-6 md:p-8">
          {/* Step 0: Personal */}
          {step === 0 && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold mb-4">Personal Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><Label>Full Name *</Label><Input placeholder="Full name" value={form.fullName} onChange={(e) => u("fullName", e.target.value)} className={inputCls} /></div>
                <div><Label>Father's Name</Label><Input placeholder="Father's name" value={form.fatherName} onChange={(e) => u("fatherName", e.target.value)} className={inputCls} /></div>
                <div><Label>Mother's Name</Label><Input placeholder="Mother's name" value={form.motherName} onChange={(e) => u("motherName", e.target.value)} className={inputCls} /></div>
                <div><Label>Date of Birth *</Label><Input type="date" value={form.dob} onChange={(e) => u("dob", e.target.value)} className={inputCls} /></div>
                <div>
                  <Label>Gender</Label>
                  <Select value={form.gender} onValueChange={(v) => u("gender", v)}>
                    <SelectTrigger className={inputCls}><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent><SelectItem value="male">Male</SelectItem><SelectItem value="female">Female</SelectItem><SelectItem value="other">Other</SelectItem></SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Marital Status</Label>
                  <Select value={form.maritalStatus} onValueChange={(v) => u("maritalStatus", v)}>
                    <SelectTrigger className={inputCls}><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent><SelectItem value="single">Single</SelectItem><SelectItem value="married">Married</SelectItem></SelectContent>
                  </Select>
                </div>
                <div><Label>Aadhaar / National ID</Label><Input placeholder="XXXX-XXXX-XXXX" value={form.aadhaar} onChange={(e) => u("aadhaar", e.target.value)} className={inputCls} /></div>
                <div><Label>PAN / Tax Number</Label><Input placeholder="ABCDE1234F" value={form.pan} onChange={(e) => u("pan", e.target.value)} className={inputCls} /></div>
                <div><Label>Phone *</Label><Input type="tel" placeholder="+91 9876543210" value={form.phone} onChange={(e) => u("phone", e.target.value)} className={inputCls} /></div>
                <div><Label>Email *</Label><Input type="email" placeholder="you@email.com" value={form.email} onChange={(e) => u("email", e.target.value)} className={inputCls} /></div>
              </div>
              <div><Label>Address</Label><Input placeholder="Full address" value={form.address} onChange={(e) => u("address", e.target.value)} className={inputCls} /></div>
            </div>
          )}

          {/* Step 1: Employment */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold mb-4">Employment Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>Occupation *</Label>
                  <Select value={form.occupation} onValueChange={(v) => u("occupation", v)}>
                    <SelectTrigger className={inputCls}><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="salaried">Salaried</SelectItem>
                      <SelectItem value="self-employed">Self-Employed</SelectItem>
                      <SelectItem value="business">Business Owner</SelectItem>
                      <SelectItem value="freelancer">Freelancer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div><Label>Company Name</Label><Input placeholder="Company" value={form.company} onChange={(e) => u("company", e.target.value)} className={inputCls} /></div>
                <div><Label>Monthly Income *</Label><Input type="number" placeholder="₹50,000" value={form.monthlyIncome} onChange={(e) => u("monthlyIncome", e.target.value)} className={inputCls} /></div>
                <div><Label>Work Experience (years)</Label><Input type="number" placeholder="5" value={form.workExperience} onChange={(e) => u("workExperience", e.target.value)} className={inputCls} /></div>
              </div>
            </div>
          )}

          {/* Step 2: Bank */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold mb-4">Bank Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><Label>Bank Name *</Label><Input placeholder="Bank name" value={form.bankName} onChange={(e) => u("bankName", e.target.value)} className={inputCls} /></div>
                <div>
                  <Label>Account Type</Label>
                  <Select value={form.accountType} onValueChange={(v) => u("accountType", v)}>
                    <SelectTrigger className={inputCls}><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent><SelectItem value="savings">Savings</SelectItem><SelectItem value="current">Current</SelectItem></SelectContent>
                  </Select>
                </div>
                <div><Label>Account Number *</Label><Input placeholder="Account number" value={form.accountNumber} onChange={(e) => u("accountNumber", e.target.value)} className={inputCls} /></div>
                <div><Label>IFSC / SWIFT Code</Label><Input placeholder="SBIN0001234" value={form.ifsc} onChange={(e) => u("ifsc", e.target.value)} className={inputCls} /></div>
              </div>
            </div>
          )}

          {/* Step 3: Card Selection */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold mb-4">Select Your Card</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {creditCards.map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => u("cardType", card.id)}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      form.cardType === card.id
                        ? "border-primary bg-primary/10 ring-1 ring-primary"
                        : "border-border bg-secondary hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{card.icon}</span>
                      <div>
                        <div className="font-medium text-sm">{card.name}</div>
                        <div className="text-xs text-muted-foreground">Fee: {card.joiningFee}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold mb-4">Review Your Application</h2>
              {[
                { title: "Personal", items: [["Name", form.fullName], ["DOB", form.dob], ["Phone", form.phone], ["Email", form.email]] },
                { title: "Employment", items: [["Occupation", form.occupation], ["Company", form.company], ["Income", `₹${form.monthlyIncome}`]] },
                { title: "Bank", items: [["Bank", form.bankName], ["Account", form.accountNumber], ["IFSC", form.ifsc]] },
                { title: "Card", items: [["Selected", creditCards.find((c) => c.id === form.cardType)?.name || "N/A"]] },
              ].map((section) => (
                <div key={section.title} className="bg-secondary/50 rounded-lg p-4">
                  <h3 className="font-medium text-sm text-primary mb-2">{section.title}</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {section.items.map(([label, value]) => (
                      <div key={label} className="text-sm">
                        <span className="text-muted-foreground">{label}:</span>{" "}
                        <span className="font-medium">{value || "—"}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t border-border/50">
            <Button variant="outline" onClick={prev} disabled={step === 0} className="gap-1">
              <ChevronLeft className="w-4 h-4" /> Back
            </Button>
            {step < steps.length - 1 ? (
              <Button onClick={next} className="gap-1">
                Next <ChevronRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button onClick={submit} className="gap-1">
                Submit Application <Send className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default ApplyPage;
