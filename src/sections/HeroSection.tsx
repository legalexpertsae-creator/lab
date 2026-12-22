"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, CheckCircle2, FileText } from "lucide-react";
import {
  motion,
  useInView,
  useReducedMotion,
  animate,
  type Variants,
} from "framer-motion";

interface HeroProps {
  onPrimaryClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

interface StatItem {
  label: string;
  numericValue?: number;
  prefix?: string;
  symbol?: string; // رمز ملاصق للرقم مثل %
  unit?: string; // وحدة عربية مثل ساعة
  textValue?: string;
  duration?: number;
}

const STATS: StatItem[] = [
  { numericValue: 100, symbol: "%", label: "خدمة مجانية بالكامل", duration: 1 },
  { numericValue: 24, unit: "ساعة", label: "متوسط وقت الاستجابة", duration: 0.8 },
  { textValue: "تأطير كامل", label: "صياغة قانونية للشكوى" },
  { numericValue: 10000, prefix: "+", label: "طلب تم توثيقه", duration: 1.2 },
];

const HIGHLIGHTS: string[] = [
  "تنظيم الوقائع والمستندات الثبوتية",
  "صياغة واضحة قابلة للإرفاق",
  "متابعة مرجعية موحدة للطلب",
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

function CountUp({ to, duration = 1 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();
  const [count, setCount] = useState(reduced ? to : 0);

  useEffect(() => {
    if (!isInView) return;
    if (reduced) {
      setCount(to);
      return;
    }
    const controls = animate(0, to, {
      duration,
      ease: "easeOut",
      onUpdate: (value) => setCount(Math.floor(value)),
    });
    return () => controls.stop();
  }, [isInView, to, duration, reduced]);

  return <span ref={ref}>{count.toLocaleString("en-US")}</span>;
}

const buttonBase =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-navy sm:h-14 sm:px-8 sm:text-base";

export function HeroSection({ onPrimaryClick }: HeroProps) {
  const reduced = useReducedMotion();
  const initialState = reduced ? "visible" : "hidden";

  return (
    <div dir="rtl" className="w-full bg-background text-foreground">
      <section className="container-page pt-4 sm:pt-6">
        <div className="relative isolate overflow-hidden rounded-3xl bg-slate-navy text-white shadow-card">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-cover bg-center opacity-70"
            style={{ backgroundImage: "url('/mm.png')" }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-navy/65 via-slate-navy/45 to-slate-dark/80"
          />

          {/* الحشوة السفلية = مقدار تداخل البطاقات + مسافة تنفّس */}
          <div className="mx-auto flex max-w-3xl flex-col items-center px-5 pb-24 pt-12 text-center sm:min-h-[32rem] sm:justify-center sm:px-8 sm:pb-28 sm:pt-16">
            <motion.h1
              custom={0}
              initial={initialState}
              animate="visible"
              variants={fadeUp}
              className="text-balance text-3xl font-bold tracking-normal text-white drop-shadow-md leading-[1.35] sm:text-5xl sm:leading-[1.3] lg:text-6xl lg:leading-[1.3]"
            >
              منصة حماية المستهلك
            </motion.h1>

            <motion.p
              custom={1}
              initial={initialState}
              animate="visible"
              variants={fadeUp}
              className="mt-4 max-w-xl text-pretty text-base drop-shadow-md leading-8 text-gold-light sm:mt-5 sm:text-lg sm:leading-9"
            >
              منصة رقمية لتقديم شكاوى المستهلكين وملاحظاتهم بسهولة، مع تنظيم
              بيانات الشكوى وتسهيل متابعة الطلب من مكان واحد.
            </motion.p>

            <motion.div
              custom={2}
              initial={initialState}
              animate="visible"
              variants={fadeUp}
              className="mt-8 flex w-full max-w-xs flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row"
            >
              <a
                href="#complaint-form"
                onClick={onPrimaryClick}
                className={`${buttonBase} group bg-white font-bold text-slate-navy hover:bg-gold-light`}
              >
                تقديم طلب توثيق شكوى
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              </a>
              <a
                href="#how-it-works"
                className={`${buttonBase} border border-white/50 font-semibold text-white hover:border-white hover:bg-white/10`}
              >
                دليل الإجراءات
              </a>
            </motion.div>

            <motion.ul
              custom={3}
              initial={initialState}
              animate="visible"
              variants={fadeUp}
              aria-label="ملخص الخدمة"
              className="mt-8 flex flex-col items-start gap-3 text-sm text-gold-light sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6"
            >
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-light" />
                  {item}
                </li>
              ))}
            </motion.ul>
          </div>
        </div>

        {/* شريط إحصائيات واحد متداخل مع الهيرو */}
        <motion.dl
          initial={initialState}
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="relative z-10 mx-3 -mt-12 grid max-w-5xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border shadow-card sm:mx-8 sm:-mt-14 md:grid-cols-4 lg:mx-auto"
        >
          {STATS.map((item) => (
            <div
              key={item.label}
              className="flex min-h-28 flex-col-reverse items-center justify-center gap-1 bg-card px-3 py-5 text-center"
            >
              <dt className="text-xs leading-5 text-muted-foreground sm:text-sm">
                {item.label}
              </dt>
              <dd className="text-xl font-bold leading-9 tabular-nums text-slate-navy sm:text-2xl">
                {item.numericValue !== undefined ? (
                  <>
                    <span dir="ltr" className="inline-block">
                      {item.prefix}
                      <CountUp to={item.numericValue} duration={item.duration} />
                      {item.symbol}
                    </span>
                    {item.unit && ` ${item.unit}`}
                  </>
                ) : (
                  item.textValue
                )}
              </dd>
            </div>
          ))}
        </motion.dl>
      </section>

      {/* من نحن */}
      <section className="container-page py-12 md:py-16">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 rounded-3xl border border-border bg-surface p-6 sm:p-8 md:flex-row md:items-center md:gap-10">
          <div className="flex shrink-0 items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <FileText className="h-5 w-5" />
            </span>
            <h2 className="text-2xl font-bold tracking-normal">من نحن</h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-foreground/80">
            خدمة إلكترونية متخصصة في إعادة تأطير وصياغة الشكاوى التجارية في دولة
            الإمارات، لضمان استيفائها للبيانات والمستندات المطلوبة قبل رفعها
            للجهات المعنية.
          </p>
        </div>
      </section>
    </div>
  );
}
