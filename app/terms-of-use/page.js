import LegalPage from "../../components/LegalPage";

export const metadata = {
  title: "Terms of Use — TOXENTRA",
  description: "Terms governing the use of the TOXENTRA website.",
};

const sections = [
  {
    "h": "1. Acceptance",
    "p": [
      "By accessing or using toxentra.com you agree to these Terms of Use. If you do not agree, please do not use the website."
    ]
  },
  {
    "h": "2. Purpose of the Website",
    "p": [
      "The website provides general information about the services of TOXENTRA R&D and Consulting Ltd. The content is for information only. It does not constitute scientific, regulatory, medical or legal advice, and it does not create a consulting relationship. Consulting services are provided only under a separate written agreement."
    ]
  },
  {
    "h": "3. Intellectual Property",
    "p": [
      "The text, graphics, logo and other content of this website belong to TOXENTRA or its licensors and are protected by applicable intellectual property laws. You may view and print the content for your own non-commercial use, but you may not copy, modify, distribute or reuse it without our prior written permission.",
      "You may not remove or alter any copyright or trademark notices on the website."
    ]
  },
  {
    "h": "4. Accuracy of Information",
    "p": [
      "We make reasonable efforts to keep the information on the website accurate and up to date, but we give no warranty that it is complete, current or error-free. Regulations and scientific guidance change, so please confirm requirements applicable to your product with us or with the relevant authority."
    ]
  },
  {
    "h": "5. Acceptable Use",
    "p": [
      "You agree not to misuse the website, including by attempting to gain unauthorised access, introducing harmful code, or using it for any unlawful purpose. Information you submit through the contact form must be accurate and must not infringe the rights of others.",
      "You also agree not to share other people's personal data without permission and not to copy site content without permission. If you breach these terms, we reserve the right to restrict or terminate your access to the website."
    ]
  },
  {
    "h": "6. Limitation of Liability",
    "p": [
      "To the extent permitted by law, TOXENTRA is not liable for any loss or damage arising from your use of, or inability to use, the website, or from reliance on its content."
    ]
  },
  {
    "h": "7. External Links",
    "p": [
      "The website may link to third-party sites such as LinkedIn. We do not control and are not responsible for their content or practices."
    ]
  },
  {
    "h": "8. Privacy",
    "p": [
      "Personal data is handled in accordance with our Privacy Policy."
    ]
  },
  {
    "h": "9. Governing Law",
    "p": [
      "These terms are governed by the laws of the Republic of Türkiye. Disputes are subject to the competent courts of Istanbul, unless mandatory law provides otherwise."
    ]
  },
  {
    "h": "10. Changes and Contact",
    "p": [
      "We may update these terms at any time by publishing a new version on this page. Questions can be sent to info@toxentra.com."
    ]
  }
];

export default function TermsOfUsePage() {
  return (
    <LegalPage
      title="Terms of Use"
      updated="Last updated: November 2026"
      intro="These terms govern your use of toxentra.com."
      sections={sections}
    />
  );
}
