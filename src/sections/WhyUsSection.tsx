"use client";

import {
  ShieldCheck,
  Clock,
  Scale,
  Users,
  ArrowLeft,
  type LucideIcon,
} from "lucide-react";

export interface FeatureItem {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export const whyUs: FeatureItem[] = [
  {
    icon: ShieldCheck,
    title: "منهجية مستقلة ومنظمة",
    desc: "معايير مهنية دقيقة لضمان حيادية التوثيق وترتيب الوقائع والمستندات بوضوح.",
  },
  {
    icon: Clock,
    title: "مراجعة سريعة ومنضبطة",
    desc: "بدء تدقيق بيانات الشكوى وإعادة صياغتها خلال متوسط 24 ساعة عمل.",
  },
  {
    icon: Scale,
    title: "تأطير قانوني متكامل",
    desc: "إعداد ملف مرجعي موحّد ومستوفٍ للمتطلبات لتسهيل رفعه للجهات المختصة.",
  },
  {
    icon: Users,
    title: "إرشاد ومرافقة للمستهلك",
    desc: "توضيح الخطوات والإجراءات اللازمة لمتابعة الشكوى في كافة إمارات الدولة.",
  },
];

interface WhyUsSectionProps {
  onPrimaryClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function WhyUsSection({ onPrimaryClick }: WhyUsSectionProps) {
  return (
    <section
      dir="rtl"
      className="container-page py-12 md:py-20 text-foreground text-right"
    >
      <div className="grid gap-5 lg:grid-cols-12 lg:items-stretch">
        {/* المزايا: بطاقات منفصلة مستديرة (تظهر على اليمين في الشاشات الكبيرة) */}
        <div className="lg:col-span-7 lg:order-1 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {whyUs.map((w, idx) => {
            const Icon = w.icon;
            return (
              <div
                key={idx}
                className="group flex flex-col rounded-3xl border border-border bg-card p-6 sm:p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-surface hover:shadow-card"
              >
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-surface border border-border text-primary transition-colors duration-300 group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground group-hover:shadow-glow">
                  <Icon className="h-6 w-6 shrink-0" aria-hidden="true" />
                </div>

                <h3 className="mt-5 text-base sm:text-lg font-bold text-foreground leading-snug">
                  {w.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  {w.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* بطاقة النص الداكنة مع الزر */}
        <div className="lg:col-span-5 lg:order-2 relative overflow-hidden rounded-3xl bg-slate-navy text-primary-foreground p-7 sm:p-10 flex flex-col justify-center gap-6 shadow-card">
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-accent/30 blur-3xl"
          />

          <div className="relative space-y-4">
            <span className="inline-flex items-center rounded-full bg-primary-foreground/10 border border-primary-foreground/20 px-4 py-1.5 text-xs sm:text-sm font-semibold text-gold-light">
              مميزات المنصة
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary-foreground leading-tight tracking-tight">
              لماذا تعتمد على منصتنا لتوثيق شكواك؟
            </h2>
            <p className="text-sm sm:text-base text-primary-foreground/80 leading-relaxed">
              نوفر لك آلية رقمية منظمة تجمع بين دقة الصياغة وسرعة الإنجاز لضمان جاهزية ملف شكواك واستيفائه قبل التوجه للجهات المعنية.
            </p>
          </div>

          <div className="relative pt-1">
            <a
              href="#complaint-form"
              onClick={onPrimaryClick}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-card hover:bg-gold-light px-8 py-3.5 text-sm font-semibold text-slate-navy transition-colors duration-200"
            >
              <span>تقديم طلب توثيق شكوى</span>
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
