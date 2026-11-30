import { FileText, Scale, Layers, Search } from "lucide-react";
import ServiceDetailLayout from "../../../components/ServiceDetailLayout";

export const metadata = {
  title: "Marketing Authorisation Dossiers and CTD — TOXENTRA",
  description:
    "Support for EU and Turkish marketing authorisation applications: CTD 2.4 Non-clinical Overview, non-clinical expert report and scientific writing of the CTD 2.5 Clinical Overview",
};

const services = [
  { icon: FileText, title: "CTD 2.4 Non-clinical Overview", text: "Report preparation, scientific revision and, depending on dossier scope, the Module 1.4.2 non-clinical expert report." },
  { icon: Scale, title: "CTD 2.5 Clinical Overview", text: "Scientific writing, clinical safety assessment and revision of existing reports." },
  { icon: Layers, title: "CTD 2.6 Non-clinical Written and Tabulated Summaries", text: "Preparation of written and tabulated toxicology summaries where required by the dossier." },
  { icon: Search, title: "Dossier Review", text: "Non-clinical data gap analysis and scientific support in responding to regulatory authority questions on toxicology and safety." }
];

const whyUs = [
  "Independent scientific expertise in toxicology and risk assessment.",
  "Evidence-based evaluations aligned with international regulatory expectations.",
  "Experience across pharmaceuticals, medical devices, cosmetics and chemicals.",
  "Transparent, scientifically justified decision-making.",
  "Project-specific solutions tailored to regulatory and product development needs.",
];

const related = [
  { title: "Toxicological Risk Assessment", href: "/services/toxicological-risk-assessment" },
  { title: "Clinical & Pharmacological Evaluation", href: "/services/clinical-pharmacological-evaluation" },
  { title: "Scientific & Toxicology Consulting", href: "/services/scientific-regulatory-consulting" }
];

export default function Page() {
  return (
    <ServiceDetailLayout
      eyebrow="Marketing Authorisation Dossiers and CTD"
      title="Scientific Writing and Toxicology Support for Marketing Authorisation Dossiers"
      subtitle="Support for EU and Turkish marketing authorisation applications: CTD 2.4 Non-clinical Overview, non-clinical expert report and scientific writing of the CTD 2.5 Clinical Overview"
      overview={[]}
      services={services}
      columns={4}
      whyUs={whyUs}
      faqs={[]}
      related={related}
      ctaTitle="Looking for independent scientific expertise?"
      ctaText="Every product presents unique toxicological and regulatory challenges. Our experts provide tailored, evidence-based solutions designed to support product safety, regulatory compliance and successful product development."
      locale="en"
    />
  );
}
