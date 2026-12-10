import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import PageHeader from "@/components/PageHeader";
import { faqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Maxton Autoz and Services Inc. in Calgary, Alberta: our location, vehicle availability, Coming Soon listings, rebuilt status, viewings, financing and prices in Canadian dollars.",
  alternates: { canonical: "/faq" },
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function FaqPage() {
  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title="Frequently asked questions"
        lead="Straight answers about our vehicles and how we work. If your question is not here, please ask us."
      />
      <section className="section">
        <div className="container-page max-w-3xl">
          <FaqList items={faqs} />
        </div>
      </section>
      <CtaBand title="Still have a question?" />
      <JsonLd data={faqStructuredData} />
    </>
  );
}
