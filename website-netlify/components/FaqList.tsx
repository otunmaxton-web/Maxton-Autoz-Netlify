import { ChevronDown } from "lucide-react";
import type { Faq } from "@/lib/faqs";

/**
 * Expandable questions built on the native <details> element, so they work
 * with a keyboard and with screen readers without any extra scripting.
 */
export default function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-line border-y border-line" data-testid="faq-list">
      {items.map((item) => (
        <details key={item.question} className="group" data-testid="faq-item">
          <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-base font-bold text-ink transition-colors duration-200 hover:text-brand-700 [&::-webkit-details-marker]:hidden">
            {item.question}
            <ChevronDown
              size={18}
              aria-hidden="true"
              className="shrink-0 text-muted transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <p className="max-w-3xl pb-6 text-sm leading-relaxed text-muted md:text-base">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
