import PricingCard from "@/components/PricingCard";

export const metadata = {
  title: "Pricing - Digital Services Directory",
  description:
    "Choose the plan that fits your team. Free, Pro, and Business tiers built for service discovery, sourcing, and support.",
};

const plans = [
  {
    name: "Free",
    subtitle: "Perfect to explore and test",
    price: "0",
    features: [
      "Access to basic service listings",
      "Search and filter offers",
      "Weekly newsletter",
      "Community support",
    ],
    recommended: false,
  },
  {
    name: "Pro",
    subtitle: "For individuals and power users",
    price: "12",
    features: [
      "Priority service recommendations",
      "Advanced filters and saved searches",
      "Early access to new offers",
      "Premium support",
    ],
    recommended: true,
  },
  {
    name: "Business",
    subtitle: "For teams and organizations",
    price: "49",
    features: [
      "Team workspace and sharing",
      "Custom sourcing requests",
      "Dedicated onboarding",
      "Usage and reporting support",
    ],
    recommended: false,
  },
];

export default function PricingPage() {
  return (
    <div className="section" style={{ paddingTop: "5rem" }}>
      <div className="container">
        <header className="page__header page__headerMain">
          <h1 className="heading-2">Pricing made simple</h1>
          <p className="text-muted page__headerText" style={{ maxWidth: "680px" }}>
            Whether you’re just getting started or scaling your team, pick the plan that matches your
            workflow.
          </p>
        </header>

        <div className="grid grid--3" style={{ gap: "1.75rem" }}>
          {plans.map((plan) => (
            <PricingCard key={plan.name} plan={plan} />
          ))}
        </div>

        <div style={{ marginTop: "3rem", textAlign: "center" }}>
          <p className="text-muted" style={{ maxWidth: "680px", margin: "0 auto" }}>
            Need a custom plan? <a href="/contact" className="button button--secondary">Contact sales</a> for a tailored solution.
          </p>
        </div>
      </div>
    </div>
  );
}
