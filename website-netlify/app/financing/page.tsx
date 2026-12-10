import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Financing Information",
  description:
    "Information about buying a used vehicle within your means from Maxton Autoz and Services Inc. in Calgary, Alberta. We do not provide financing approval or guarantee loan availability.",
  alternates: { canonical: "/financing" },
};

const budgetPoints = [
  "The purchase price of the vehicle.",
  "Insurance, which you will need before you drive.",
  "Registration and any other costs of putting the vehicle on the road.",
  "Fuel and regular maintenance.",
  "A little set aside for unexpected repairs, as with any used vehicle.",
];

export default function FinancingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Financing"
        title="Buying within your means"
        lead="This page is for information only. We do not offer financing applications, credit checks or loan approvals."
      />

      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div className="prose-block">
            <blockquote className="border-l-2 border-brand pl-6 md:pl-8" data-testid="financing-statement">
              <p className="!mt-0 font-display !text-xl font-semibold !leading-relaxed tracking-tight !text-ink md:!text-2xl md:!leading-relaxed">
                We believe buying a vehicle should not put unnecessary pressure on your finances. We focus on
                affordable vehicles and encourage customers to understand their budget before making a decision.
              </p>
            </blockquote>

            <h2>Why paying within your means matters</h2>
            <p>
              A vehicle should make your life easier. It should not become a monthly worry. When a payment is too
              large for your budget, it can take money away from rent, groceries and savings for a long time.
            </p>
            <p>
              That is why we focus on vehicles at accessible prices. For many of our customers, choosing a more
              affordable vehicle means borrowing less, or not borrowing at all.
            </p>

            <h2>Know your budget first</h2>
            <p>Before you decide on a vehicle, it helps to think about the full cost of owning it:</p>
            <ul>
              {budgetPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <h2>If you need financing</h2>
            <p>
              If you need a loan to buy a vehicle, we encourage you to explore your options independently, for
              example with your own bank or credit union, before you commit to a purchase. Make sure you
              understand the interest rate, the length of the loan and the total amount you will pay back.
            </p>
            <p>
              We do not promise financing approval, and we cannot guarantee that a lender will approve a loan for
              you. Any financing is an arrangement between you and the lender you choose.
            </p>
          </div>

          <aside className="space-y-6">
            <div className="note p-6" role="note" data-testid="financing-disclaimer">
              <Info size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-ink" />
              <div>
                <h2 className="font-display text-lg font-bold text-ink">Please note</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  Maxton Autoz does not provide financing approval or guarantee loan availability. Actual financing
                  terms depend on the lender and buyer.
                </p>
              </div>
            </div>

            <div className="card p-6">
              <h2 className="font-display text-lg font-bold text-ink">Estimate a monthly payment</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Each vehicle page has a simple payment estimator. It is for illustration only and does not collect
                or send any of your information.
              </p>
              <Link href="/inventory" className="btn-primary mt-5">
                Browse Inventory
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title="Want to talk through your budget?"
        text="Tell us what you can comfortably spend and we will point you toward practical options, without any pressure."
      />
    </>
  );
}
