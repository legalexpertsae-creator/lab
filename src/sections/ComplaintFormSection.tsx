import { ShieldCheck, Lock, FileCheck2 } from "lucide-react";
import { ComplaintForm } from "@/components/site/ComplaintForm";

export function ComplaintFormSection() {
  return (
    <section
      aria-label="قسم تقديم الشكوى التجارية"
      dir="rtl"
      className="container-page py-12 md:py-20 text-right"
    >
      {/* حاوية داكنة بزوايا دائرية، تحتوي الرأس والنموذج معاً */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-navy text-primary-foreground shadow-card">
        {/* وهج ناعم في الخلفية */}
        <div
          aria-hidden="true"
          className="absolute -top-28 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-accent/30 blur-3xl"
        />

        <div className="relative z-10 px-5 sm:px-10 md:px-14 pt-12 md:pt-16 pb-6 md:pb-10">
          {/* رأس القسم: في المنتصف */}
          <div className="mx-auto max-w-2xl flex flex-col items-center text-center gap-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold text-gold-light">
              <FileCheck2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>نموذج التوثيق الرسمي</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-primary-foreground leading-tight">
              قدّم شكواك التجارية الآن
            </h2>

            <p className="text-sm sm:text-base text-primary-foreground/80 leading-relaxed">
              يرجى تعبئة بيانات الشكوى والمستندات الداعمة بدقة؛ ليتم تدقيقها وإعادة صياغتها قانونياً وإصدار ملفك المرجعي الموثّق.
            </p>

            {/* شارات الطمأنة على شكل حبّات */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs text-primary-foreground/90">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/15 px-4 py-2">
                <Lock className="h-4 w-4 text-gold-light shrink-0" aria-hidden="true" />
                <span>بيانات مشفّرة وسرية تامة</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/15 px-4 py-2">
                <ShieldCheck className="h-4 w-4 text-gold-light shrink-0" aria-hidden="true" />
                <span>خدمة مجانية بالكامل</span>
              </div>
            </div>
          </div>
        </div>

        {/* حاوية النموذج: بطاقة بيضاء مستديرة داخل الحاوية الداكنة */}
        <div className="relative z-10 px-3 sm:px-6 md:px-10 pb-3 sm:pb-6 md:pb-10">
          <div
            id="complaint-form"
            aria-label="نموذج توثيق الشكاوى"
            data-webmcp-tool="complaint_submission"
            className="mx-auto max-w-4xl scroll-mt-24 rounded-2xl sm:rounded-3xl bg-card text-foreground p-6 sm:p-8 md:p-10 min-h-[500px] shadow-glow"
          >
            <ComplaintForm />
          </div>
        </div>
      </div>
    </section>
  );
}