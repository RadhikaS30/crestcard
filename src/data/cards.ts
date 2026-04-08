export interface CreditCard {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  benefits: string[];
  joiningFee: string;
  annualFee: string;
  minIncome: string;
  eligibility: string[];
  features: string[];
  feesAndCharges: { label: string; value: string }[];
  gradient: string;
  icon: string;
}

export const creditCards: CreditCard[] = [
  {
    id: "regular",
    name: "Regular Credit Card",
    slug: "regular",
    tagline: "Your everyday spending companion with essential rewards",
    benefits: ["1% cashback on all purchases", "No annual fee for first year", "Fuel surcharge waiver", "EMI conversion on purchases"],
    joiningFee: "₹500",
    annualFee: "₹500",
    minIncome: "₹15,000/month",
    eligibility: ["Minimum age 21 years", "Salaried or self-employed", "Minimum income ₹15,000/month", "Valid ID and address proof"],
    features: ["Contactless payments", "Virtual card for online shopping", "Auto-debit facility", "SMS & email alerts"],
    feesAndCharges: [
      { label: "Joining Fee", value: "₹500" },
      { label: "Annual Fee", value: "₹500 (waived on ₹50K annual spend)" },
      { label: "Interest Rate", value: "3.49% per month" },
      { label: "Late Payment", value: "₹100 - ₹750" },
    ],
    gradient: "from-blue-600 to-blue-800",
    icon: "💳",
  },
  {
    id: "premium",
    name: "Premium Credit Card",
    slug: "premium",
    tagline: "Elevated lifestyle with premium privileges and rewards",
    benefits: ["2x reward points on dining & entertainment", "Airport lounge access (4/year)", "Golf privileges", "Concierge services"],
    joiningFee: "₹2,500",
    annualFee: "₹2,500",
    minIncome: "₹50,000/month",
    eligibility: ["Minimum age 21 years", "Minimum income ₹50,000/month", "Good credit score (700+)", "Stable employment history"],
    features: ["Priority customer support", "Travel insurance up to ₹10L", "Purchase protection", "Extended warranty"],
    feesAndCharges: [
      { label: "Joining Fee", value: "₹2,500" },
      { label: "Annual Fee", value: "₹2,500 (waived on ₹2L annual spend)" },
      { label: "Interest Rate", value: "3.25% per month" },
      { label: "Late Payment", value: "₹200 - ₹1,000" },
    ],
    gradient: "from-amber-500 to-orange-700",
    icon: "⭐",
  },
  {
    id: "travel",
    name: "Travel Credit Card",
    slug: "travel",
    tagline: "Unlock the world with unmatched travel rewards",
    benefits: ["5x miles on flight bookings", "Unlimited lounge access", "Zero forex markup", "Complimentary travel insurance"],
    joiningFee: "₹3,000",
    annualFee: "₹3,000",
    minIncome: "₹60,000/month",
    eligibility: ["Minimum age 21 years", "Minimum income ₹60,000/month", "Good credit score (720+)", "Valid passport"],
    features: ["Airline miles conversion", "Hotel booking discounts", "Car rental insurance", "Trip cancellation cover"],
    feesAndCharges: [
      { label: "Joining Fee", value: "₹3,000" },
      { label: "Annual Fee", value: "₹3,000 (waived on ₹3L annual spend)" },
      { label: "Interest Rate", value: "3.25% per month" },
      { label: "Forex Markup", value: "0%" },
    ],
    gradient: "from-cyan-500 to-teal-700",
    icon: "✈️",
  },
  {
    id: "super-premium",
    name: "Super Premium Credit Card",
    slug: "super-premium",
    tagline: "The ultimate luxury card for the elite",
    benefits: ["10x reward points on luxury brands", "Unlimited global lounge access", "Dedicated relationship manager", "Luxury hotel upgrades"],
    joiningFee: "₹10,000",
    annualFee: "₹10,000",
    minIncome: "₹2,00,000/month",
    eligibility: ["Minimum age 21 years", "Minimum income ₹2,00,000/month", "Excellent credit score (750+)", "By invitation or high net worth"],
    features: ["Metal card design", "Private jet booking", "Yacht & helicopter services", "Art & wine curation"],
    feesAndCharges: [
      { label: "Joining Fee", value: "₹10,000" },
      { label: "Annual Fee", value: "₹10,000 (waived on ₹10L annual spend)" },
      { label: "Interest Rate", value: "2.99% per month" },
      { label: "Cash Advance", value: "2.5% of amount" },
    ],
    gradient: "from-purple-600 to-indigo-900",
    icon: "👑",
  },
  {
    id: "secured",
    name: "Secured Credit Card",
    slug: "secured",
    tagline: "Build your credit score with a secured deposit",
    benefits: ["Build credit history", "Low interest rates", "Easy approval", "Upgrade path to unsecured cards"],
    joiningFee: "₹200",
    annualFee: "₹200",
    minIncome: "₹10,000/month",
    eligibility: ["Minimum age 18 years", "Fixed deposit as collateral", "No minimum credit score", "Valid ID proof"],
    features: ["80% of FD as credit limit", "Interest earned on FD", "Monthly reporting to credit bureaus", "Online account management"],
    feesAndCharges: [
      { label: "Joining Fee", value: "₹200" },
      { label: "Annual Fee", value: "₹200" },
      { label: "Interest Rate", value: "2.99% per month" },
      { label: "Security Deposit", value: "₹25,000 minimum FD" },
    ],
    gradient: "from-green-600 to-emerald-800",
    icon: "🔒",
  },
  {
    id: "co-branded",
    name: "Co-branded Credit Card",
    slug: "co-branded",
    tagline: "Exclusive partner rewards and special privileges",
    benefits: ["Partner brand discounts up to 25%", "Accelerated reward points", "Welcome vouchers worth ₹5,000", "Early access to sales"],
    joiningFee: "₹1,000",
    annualFee: "₹1,000",
    minIncome: "₹30,000/month",
    eligibility: ["Minimum age 21 years", "Minimum income ₹30,000/month", "Good credit score (680+)", "Partner brand membership preferred"],
    features: ["Partner loyalty integration", "Milestone bonuses", "Category-specific accelerators", "Exclusive events access"],
    feesAndCharges: [
      { label: "Joining Fee", value: "₹1,000" },
      { label: "Annual Fee", value: "₹1,000 (waived on ₹1L annual spend)" },
      { label: "Interest Rate", value: "3.49% per month" },
      { label: "Late Payment", value: "₹100 - ₹750" },
    ],
    gradient: "from-pink-500 to-rose-800",
    icon: "🤝",
  },
  {
    id: "cashback",
    name: "Cashback Credit Card",
    slug: "cashback",
    tagline: "Earn real cashback on every single purchase",
    benefits: ["5% cashback on groceries", "3% on fuel", "1.5% on all other spends", "No cap on cashback"],
    joiningFee: "₹750",
    annualFee: "₹750",
    minIncome: "₹25,000/month",
    eligibility: ["Minimum age 21 years", "Minimum income ₹25,000/month", "Good credit score (700+)", "Salaried or self-employed"],
    features: ["Automatic cashback credit", "No redemption hassle", "Spend analytics", "Budget tracking tools"],
    feesAndCharges: [
      { label: "Joining Fee", value: "₹750" },
      { label: "Annual Fee", value: "₹750 (waived on ₹75K annual spend)" },
      { label: "Interest Rate", value: "3.49% per month" },
      { label: "Overlimit Charges", value: "2.5% of overlimit amount" },
    ],
    gradient: "from-yellow-500 to-amber-700",
    icon: "💰",
  },
  {
    id: "business",
    name: "Business Credit Card",
    slug: "business",
    tagline: "Fuel your business growth with smart financing",
    benefits: ["Higher credit limits", "Expense management tools", "GST input tax credit", "Employee add-on cards"],
    joiningFee: "₹2,000",
    annualFee: "₹2,000",
    minIncome: "₹75,000/month (business revenue)",
    eligibility: ["Registered business entity", "Minimum 2 years in business", "Annual turnover ₹10L+", "Good business credit profile"],
    features: ["Corporate expense reporting", "Multiple add-on cards", "Higher transaction limits", "Dedicated business support"],
    feesAndCharges: [
      { label: "Joining Fee", value: "₹2,000" },
      { label: "Annual Fee", value: "₹2,000 (waived on ₹3L annual spend)" },
      { label: "Interest Rate", value: "3.25% per month" },
      { label: "Add-on Card Fee", value: "₹500 per card" },
    ],
    gradient: "from-slate-500 to-slate-800",
    icon: "💼",
  },
];

export const getCardBySlug = (slug: string) => creditCards.find((c) => c.slug === slug);
