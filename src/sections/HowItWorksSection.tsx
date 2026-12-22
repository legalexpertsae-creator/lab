"use client";

export interface StepItem {
  n: string;
  title: string;
  desc: string;
}

export const steps: StepItem[] = [
  {
    n: "01",
    title: "تعبئة نموذج الشكوى",
    desc: "إدخال التفاصيل الأساسية للمشكلة وبيانات المنشأة التجارية المعنية خلال دقائق.",
  },
  {
    n: "02",
    title: "التدقيق وإعادة التأطير",
    desc: "مراجعة اكتمال البيانات والمستندات الثبوتية وصياغة الشكوى بصيغة قانونية واضحة.",
  },
  {
    n: "03",
    title: "إصدار ملف موثّق ورقم مرجعي",
    desc: "تجهيز ملف الشكوى الرسمي برقم مرجعي لتمكينك من تقديمه للجهات المختصة بسهولة.",
  },
  {
    n: "04",
    title: "متابعة المستجدات والتوجيه",
    desc: "توفير إرشادات المتابعة والتحديثات اللازمة لاستكمال الإجراءات حتى معالجة الطلب.",
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      dir="rtl"
      className="container-page py-12 md:py-20 text-foreground text-right"
    >
      {/* حاوية ناعمة بزوايا دائرية كبيرة */}
      <div className="rounded-3xl bg-surface border border-border px-5 sm:px-10 py-12 md:py-16">
        {/* العناوين في المنتصف */}
        <div className="mx-auto max-w-2xl flex flex-col items-center text-center gap-3">
          <span className="inline-flex items-center rounded-full bg-card border border-border px-4 py-1.5 text-xs sm:text-sm font-semibold text-primary">
            خطوات عمل واضحة
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            آلية توثيق وتنظيم الشكاوى
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            خطوات منظمة تضمن استيفاء بيانات شكواك وصياغتها بدقة قبل رفعها للجهات المعنية.
          </p>
        </div>

        {/* الخطوات: بطاقات منفصلة مع خط يصل الدوائر على الشاشات الكبيرة */}
        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-7 right-[12.5%] left-[12.5%] h-0.5 rounded-full bg-border"
          />

          <ol className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {steps.map((s) => (
              <li
                key={s.n}
                className="group flex flex-col items-center text-center rounded-3xl border border-border bg-card p-6 sm:p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-card"
              >
                {/* دائرة الرقم */}
                <div className="relative z-10 -mt-1 grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground font-mono text-lg font-bold shadow-glow ring-4 ring-surface">
                  {s.n}
                </div>

                <span className="mt-4 inline-flex items-center rounded-full bg-gold-light/60 px-3 py-1 text-xs font-bold text-primary">
                  الخطوة {s.n}
                </span>

                {/* العنوان والوصف */}
                <h3 className="mt-3 text-base sm:text-lg font-bold text-foreground leading-snug">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
