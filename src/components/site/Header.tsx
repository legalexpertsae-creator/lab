"use client";

import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, ArrowLeft, ChevronDown } from "lucide-react";

const navItems: ReadonlyArray<{
  to: string;
  label: string;
  hasDropdown?: boolean;
}> = [
  { to: "/", label: "الرئيسية" },
  { to: "/about", label: "عن المنصة" },
  {
    to: "/how-it-works",
    label: "كيف تعمل المنصة",
    hasDropdown: true,
  },
  { to: "/faq", label: "الأسئلة الشائعة" },
  { to: "/contact", label: "تواصل معنا" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full px-3 sm:px-5 pt-3 pointer-events-none">
      {/* الشريط العائم بشكل حبّة */}
      <div className="pointer-events-auto mx-auto max-w-7xl rounded-full border border-border bg-background/85 backdrop-blur-xl shadow-card">
        <div className="flex h-16 md:h-[4.5rem] items-center justify-between gap-4 ps-3 pe-3 sm:ps-4 sm:pe-4 dir-rtl">
          {/* 1. اليمين: الشعار واسم المنصة */}
          <Link
            to="/"
            className="group flex items-center gap-3 shrink-0 transition-opacity duration-200 hover:opacity-90"
          >
            <span className="grid h-11 w-11 md:h-12 md:w-12 place-items-center rounded-full bg-surface border border-border">
              <img
                src="/kk.png"
                alt="شعار منصة حماية المستهلك"
                className="h-7 md:h-8 w-auto object-contain"
                // @ts-ignore
                fetchPriority="high"
              />
            </span>

            <div className="flex flex-col">
              <span className="text-sm md:text-base font-bold text-foreground leading-tight">
                منصة حماية المستهلك
              </span>
              <span className="text-[11px] md:text-xs text-muted-foreground font-medium leading-none mt-1">
                دولة الإمارات العربية المتحدة
              </span>
            </div>
          </Link>

          {/* 2. المنتصف: روابط التنقل داخل كبسولة */}
          <nav
            aria-label="التنقل الرئيسي"
            className="hidden lg:flex items-center gap-1 rounded-full bg-surface p-1.5"
          >
            {navItems.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs xl:text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-card transition-colors duration-200 whitespace-nowrap"
                activeProps={{
                  className:
                    "bg-primary text-primary-foreground font-bold shadow-soft hover:bg-primary hover:text-primary-foreground",
                }}
                activeOptions={{ exact: n.to === "/" }}
              >
                <span>{n.label}</span>
                {n.hasDropdown && <ChevronDown className="h-3.5 w-3.5 opacity-70" />}
              </Link>
            ))}
          </nav>

          {/* 3. اليسار: زر الإجراء الرئيسي وزر الموبايل */}
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center">
              <Link
                to="/"
                hash="complaint-form"
                className="group inline-flex items-center gap-2 rounded-full bg-primary hover:bg-gold-accent text-primary-foreground font-semibold px-6 py-3 text-xs lg:text-sm transition-colors duration-200 shadow-glow"
              >
                <span>تقديم طلب شكوى</span>
                <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
              </Link>
            </div>

            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card text-secondary-foreground lg:hidden transition-colors hover:bg-muted"
              aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* قائمة الموبايل: بطاقة عائمة بزوايا دائرية */}
      <div
        className={
          "lg:hidden pointer-events-auto mx-auto max-w-7xl overflow-hidden transition-all duration-300 ease-in-out " +
          (open ? "max-h-[480px] opacity-100 mt-2" : "max-h-0 opacity-0 mt-0")
        }
      >
        <div className="rounded-3xl border border-border bg-background/95 backdrop-blur-xl shadow-card p-3 flex flex-col gap-1.5 dir-rtl">
          {navItems.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium text-secondary-foreground bg-card hover:bg-muted transition-colors"
              activeProps={{
                className:
                  "bg-primary text-primary-foreground font-bold hover:bg-primary",
              }}
              activeOptions={{ exact: n.to === "/" }}
            >
              <span>{n.label}</span>
              {n.hasDropdown && <ChevronDown className="h-4 w-4 opacity-70" />}
            </Link>
          ))}

          <Link
            to="/"
            hash="complaint-form"
            onClick={() => setOpen(false)}
            className="group mt-1.5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary hover:bg-gold-accent text-primary-foreground font-semibold px-5 py-3.5 text-sm transition-colors shadow-glow"
          >
            <span>تقديم طلب شكوى</span>
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          </Link>
        </div>
      </div>
    </header>
  );
}