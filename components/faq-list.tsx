import { Plus } from "lucide-react";
import { faq } from "@/content/faq";

export function FaqList({ items = faq }: { items?: readonly { question: string; answer: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <details key={item.question} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-start [&::-webkit-details-marker]:hidden">
            <span className="font-display text-[1.02rem] leading-snug tracking-[-0.015em] text-ink">
              {item.question}
            </span>
            <Plus
              className="mt-0.5 h-4 w-4 shrink-0 text-ink-3 transition-transform duration-300 ease-out-quart group-open:rotate-45 group-open:text-saffron-2"
              aria-hidden="true"
            />
          </summary>
          <p className="max-w-2xl pb-6 text-[0.9rem] leading-relaxed text-ink-2">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
