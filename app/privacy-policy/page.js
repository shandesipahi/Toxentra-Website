import LegalPage from "../../components/LegalPage";

export const metadata = {
  title: "Privacy Policy — TOXENTRA",
  description: "How TOXENTRA collects, uses and protects personal data submitted through its website.",
};

const sections = [
  {
    "h": "1. Data Controller",
    "p": [
      "TOXENTRA R&D and Consulting Ltd. (\"TOXENTRA\", \"we\"), Teknopol Istanbul, Türkiye, is the data controller for personal data processed through this website. Contact: info@toxentra.com. We have not appointed a data protection officer."
    ]
  },
  {
    "h": "2. Personal Data We Process",
    "p": [
      "Identity and contact data: first name, last name and email address that you enter in the contact form.",
      "Professional data: your company or institution, if you provide it.",
      "Enquiry data: the subject you select and the content of your message.",
      "Technical data: IP address, browser and device information, pages visited and time of visit, collected automatically by our hosting and tag services.",
      "Providing the contact-form fields marked as required is voluntary, but without them we cannot receive and answer your enquiry."
    ]
  },
  {
    "h": "3. Purposes and Legal Basis",
    "p": [
      "Answering your enquiry and communicating with you about it, and taking steps at your request before a possible service agreement. Legal basis: processing is necessary for the establishment of a contractual relationship at your request, and for our legitimate interests, provided your fundamental rights and freedoms are not harmed (KVKK Art. 5/2-c and 5/2-f; GDPR Art. 6(1)(b) and 6(1)(f)).",
      "To keep the website secure. Legal basis: our legitimate interests (KVKK Art. 5/2-f; GDPR Art. 6(1)(f)). Analytics and advertising cookies, used to measure how the site is used and how our online campaigns perform, rely only on the explicit consent you give in the cookie notice (KVKK Art. 5/1; GDPR Art. 6(1)(a)). If you decline, these cookies are not set.",
      "Complying with legal obligations and establishing, exercising or defending legal claims (KVKK Art. 5/2-a, 5/2-ç, 5/2-e; GDPR Art. 6(1)(c) and 6(1)(f)).",
      "We do not use your data for automated decision-making or profiling that produces legal effects for you, and we do not sell personal data.",
      "We do not use the information you submit through the contact form to send commercial electronic messages (such as newsletters or promotional announcements) without your explicit consent."
    ]
  },
  {
    "h": "4. How We Collect Data",
    "p": [
      "Data is collected electronically: directly from you when you submit the contact form, and automatically through the website's hosting infrastructure and tags when you visit."
    ]
  },
  {
    "h": "5. Recipients and Transfers Abroad",
    "p": [
      "Contact-form messages are sent to our email inbox through an email delivery service provider. The website is hosted by a cloud hosting provider, and a Google advertising tag is installed on the site. These service providers process data on our behalf or under their own terms and may be located outside Türkiye, including in the United States.",
      "Where data is transferred abroad, we do so in line with KVKK Art. 9 and, where applicable, GDPR Chapter V, relying on the mechanisms those laws allow (for example an adequacy decision, standard contractual clauses or other appropriate safeguards). You can ask us for details at info@toxentra.com.",
      "We may also disclose data to public authorities or courts where the law requires it. We do not share your data with third parties for their own marketing."
    ]
  },
  {
    "h": "6. Retention",
    "p": [
      "We keep enquiry data for as long as needed to answer your request and for related follow-up, and afterwards only for the period required by law or needed to establish, exercise or defend legal claims. We then delete, destroy or anonymise it."
    ]
  },
  {
    "h": "7. Your Rights",
    "p": [
      "Under KVKK Art. 11 you may: learn whether your data is processed and request information about it; learn the purpose of processing and whether it is used accordingly; know the third parties to whom data is transferred in Türkiye or abroad; request correction of incomplete or inaccurate data; request deletion or destruction within the conditions of Art. 7; request that these actions be notified to third parties to whom data was transferred; object to a result against you arising from exclusively automated analysis; and claim compensation for damage caused by unlawful processing.",
      "If the GDPR applies to you, you also have the right to data portability, to restrict or object to processing, and to withdraw any consent at any time without affecting earlier processing.",
      "To use these rights, write to info@toxentra.com with enough information for us to identify you. We reply within the time limits set by law, normally within thirty days. You may also complain to the Personal Data Protection Authority of Türkiye (kvkk.gov.tr) or, where the GDPR applies, to your local supervisory authority.",
      "We may ask for additional information to verify that a request is yours."
    ]
  },
  {
    "h": "8. Cookies and Tags",
    "p": [
      "A cookie is a small text file placed in your browser when you visit a website; it helps us recognise the site and measure how it is used.",
      "The website uses a Google tag to measure traffic and conversions from our online advertising. The tag loads with all cookie permissions switched off when you first visit; analytics and advertising cookies are activated only if you choose \"Accept\" in the notice shown on screen. If you choose \"Decline\", these cookies are not set.",
      "Your choice is stored in your browser. You can reset it by clearing the site's data in your browser, and you can also block or delete cookies in your browser settings."
    ]
  },
  {
    "h": "9. Security",
    "p": [
      "We take appropriate technical and administrative measures to protect personal data against unauthorised access, loss and misuse. No transmission over the internet is completely secure.",
      "Your connection to the website is encrypted using HTTPS (TLS)."
    ]
  },
  {
    "h": "10. Changes",
    "p": [
      "We may update this notice. The current version is always on this page with its date of last update."
    ]
  }
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="Last updated: November 2026"
      intro="This notice explains how TOXENTRA processes personal data collected through toxentra.com, as required by Art. 10 of the Turkish Personal Data Protection Law No. 6698 (KVKK) and, where applicable, Art. 13 of the GDPR."
      sections={sections}
    />
  );
}
