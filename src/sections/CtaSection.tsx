import { ArrowLeft } from "lucide-react";

interface CtaSectionProps {
  onPrimaryClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function CtaSection({ onPrimaryClick }: CtaSectionProps) {
  return (
    <section dir="rtl" className="py-12 md:py-20">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-slate-navy text-primary-foreground shadow-card">
          {/* وهج ناعم في الخلفية */}
          <div
            aria-hidden="true"
            className="absolute -top-24 right-1/4 h-64 w-64 rounded-full bg-accent/35 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-primary/40 blur-3xl"
          />

          <div className="relative z-10 flex flex-col items-center gap-6 px-6 py-12 text-center sm:px-10 md:px-16 md:py-16">
            {/* الشارة */}
            <span className="inline-flex items-center rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-xs font-bold tracking-wide text-gold-light backdrop-blur-sm">
              حماية حقوقك أمانتنا
            </span>

            <h2 className="max-w-3xl text-2xl font-bold leading-tight text-primary-foreground sm:text-3xl md:text-4xl">
              لا تتنازل عن حقك.. وثّق شكواك الآن بأسلوب رسمّي ومعتمد
            </h2>

            <p className="max-w-xl text-sm leading-relaxed text-primary-foreground/80 md:text-base">
              خطوات بسيطة وسريعة لتقديم كافة التفاصيل والمستندات للحفاظ على حقوقك التجارية.
            </p>

            {/* الزر */}
            <a
              href="#complaint-form"
              onClick={onPrimaryClick}
              className="group mt-2 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-card px-9 py-4 text-sm font-semibold text-slate-navy shadow-glow transition-colors duration-200 hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-slate-navy sm:w-auto"
            >
              <span>ابدأ تقديم الشكوى الآن</span>
              <ArrowLeft
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
