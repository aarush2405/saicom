import { Plus } from "lucide-react";

export type FaqItem = { question: string; answer: string };

/** Native disclosure: works before scripts load and is found by in-page search. */
export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="max-w-3xl border-t">
      {items.map((item) => (
        <details key={item.question} className="group border-b">
          <summary className="flex min-h-14 items-center justify-between gap-6 py-4 font-medium hover:text-navy">
            {item.question}
            <Plus
              className="size-5 shrink-0 text-ink-3 transition-transform group-open:rotate-45"
              strokeWidth={1.5}
              aria-hidden
            />
          </summary>
          <p className="pb-6 pr-8 text-ink-2">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
