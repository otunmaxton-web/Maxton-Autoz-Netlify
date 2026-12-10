import { ChevronDown } from "lucide-react";
import type { Faq } from "@/lib/faqs";

/**
 * Expandable questions built on the native <details> element, so they work
 * with a keyboard and with screen readers without any extra scripting.
 */
export default function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-line rounded-card border border-line bg-white" data-testid="faq-list">
      {items.map((item) => (
        <details key={item.question} className="group px-5 md:px-6" data-testid="faq-item">
          <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-base font-bold text-ink [&::-webkit-details-marker]:hidden">
            {item.question}
            <ChevronDown
              size={20}
              aria-hidden="true"
              className="shrink-0 text-muted transition-transform group-open:rotate-180"
            />
          </summary>
          <p className="pb-5 text-sm leading-relaxed text-muted md:text-base">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
