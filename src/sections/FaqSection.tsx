import { Link } from "@tanstack/react-router";
import { HelpCircle, ChevronLeft, ChevronDown } from "lucide-react";

export interface FaqItem {
  q: string;
  a: string;
}

export const faqPreview: FaqItem[] = [
  {
    q: "كيف تعمل منصة حماية المستهلك لتقديم الشكاوى؟",
    a: "تتيح لك المنصة تقديم بيانات شكواك والوثائق الداعمة بسهولة. يقوم فريقنا بمراجعتها، توثيقها برقم مرجعي، ثم مخاطبة الشركة المعنية لمتابعة التوصل إلى حل إيجابي.",
  },
  {
    q: "هل خدمة تقديم الشكوى مجانية للمستهلكين في الإمارات؟",
    a: "نعم، خدمة توثيق وتقديم ومتابعة الشكاوى مجانية بالكامل لجميع المستهلكين والمتعاملين داخل دولة الإمارات العربية المتحدة.",
  },
  {
    q: "ما الدور الذي تقوم به المنصة لحل المشكلة مع الشركة؟",
    a: "نقوم بتوثيق الشكوى قانونياً، إصدار الرقم المرجعي، ومخاطبة إدارة المنشأة التجارية للوصول إلى تسوية عادلة تحمي حقوق المستهلك وفق الأنظمة المتبعة.",
  },
];

export function FaqSection() {
  return (
    <section dir="rtl" className="container-page py-12 md:py-20 text-right">
      <div className="mx-auto max-w-3xl">
        {/* العنوان في المنتصف */}
        <div className="flex flex-col items-center text-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-gold-light px-4 py-1.5 text-xs sm:text-sm font-bold text-primary">
            <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>الأسئلة الشائعة</span>
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            استفسارات تتكرر باستمرار
          </h2>
          <p className="max-w-xl text-sm sm:text-base text-muted-foreground leading-relaxed">
            إليك إجابات لأبرز الأسئلة المتعلقة بتقديم وتوثيق الشكاوى التجارية للمستهلكين.
          </p>
        </div>

        {/* الأسئلة: بطاقات مستديرة قابلة للفتح والإغلاق (الأولى مفتوحة) */}
        <div className="mt-10 space-y-3">
          {faqPreview.map((f, idx) => (
            <details
              key={idx}
              open={idx === 0}
              className="group rounded-3xl border border-border bg-card shadow-soft transition-shadow duration-200 open:border-primary/40 open:shadow-card"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-3xl p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
                <span className="text-sm sm:text-base font-bold text-foreground leading-snug">
                  {f.q}
                </span>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-surface text-primary transition-all duration-200 group-open:rotate-180 group-open:bg-primary group-open:text-primary-foreground">
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </span>
              </summary>
              <p className="px-5 sm:px-6 pb-5 sm:pb-6 text-xs sm:text-sm leading-7 text-muted-foreground">
                {f.a}
              </p>
            </details>
          ))}
        </div>

        {/* رابط كل الأسئلة */}
        <div className="mt-8 flex justify-center">
          <Link
            to="/faq"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3 text-sm font-bold text-primary shadow-soft transition-colors hover:bg-primary hover:text-primary-foreground hover:border-primary"
          >
            عرض جميع الأسئلة
            <ChevronLeft
              className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
