import FaqAccordion from "@/components/FaqAccordion";

const faqItems = [
  {
    question: "What kind of services can I find on this platform?",
    answer:
      "You can explore digital services, premium tools, subscription offers, social media support, web design resources, analytics solutions, and related business services.",
  },
  {
    question: "Do I need to create an account to browse the website?",
    answer:
      "No. You can browse the platform and review listings without creating an account or providing login credentials.",
  },
  {
    question: "How can I contact support if I need help?",
    answer:
      "You can contact us through the support page, by email at abubakkarpraew@gmail.com, or by phone at +92-309-4222287.",
  },
  {
    question: "Are all services and subscriptions managed directly by this website?",
    answer:
      "Some listings represent our own offers, while others may refer to selected tools or third-party services. Always review the specific listing details before purchasing or using a service.",
  },
  {
    question: "Can I request a service or tool to be added?",
    answer:
      "Yes. If you want us to consider a service, tool, or offer for inclusion, send the details through the contact or support page.",
  },
  {
    question: "How often is the website updated?",
    answer:
      "We update listings, content, and support pages regularly to keep information relevant and useful for visitors.",
  },
];

export const metadata = {
  title: "FAQ - Digital Services Directory",
  description:
    "Find answers to common questions about the website, services, support, subscriptions, and general usage.",
};

export default function FaqPage() {
  return (
    <div className="section" style={{ paddingTop: "5rem" }}>
      <div className="container" style={{ display: "grid", gap: "2.5rem" }}>
        <section className="page__header page__headerMain">
          <h1 className="heading-2">FAQ</h1>
          <p className="text-muted page__headerText">
            Find answers to common questions about our services, support process, subscriptions,
            and how to use the platform effectively.
          </p>
        </section>

        <section>
          <FaqAccordion items={faqItems} />
        </section>
      </div>
    </div>
  );
}
