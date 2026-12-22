import { Link } from "@tanstack/react-router";
import { Mail } from "lucide-react";

const linkClass =
  "inline-flex rounded-full px-3 py-1.5 -mx-3 transition-colors hover:bg-card hover:text-primary focus-visible:bg-card focus-visible:text-primary";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer dir="rtl" className="px-3 sm:px-5 pb-4 sm:pb-6 pt-6 text-foreground text-right">
      {/* بطاقة الفوتر العائمة بزوايا دائرية */}
      <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-border bg-surface shadow-soft">
        <div className="grid gap-10 px-6 py-12 sm:px-10 md:grid-cols-4 md:py-14">
          {/* 1. الشعار والوصف */}
          <div className="md:col-span-2 space-y-5">
            <Link
              to="/"
              className="inline-flex items-center gap-3 transition-opacity duration-200 hover:opacity-90"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full bg-card border border-border">
                <img
                  src="/kk.png"
                  alt="شعار منصة حماية المستهلك"
                  width={40}
                  height={40}
                  className="h-8 w-auto shrink-0 object-contain"
                  loading="lazy"
                />
              </span>
              <div className="flex flex-col">
                <span className="text-base font-bold text-foreground leading-tight">
                  منصة حماية المستهلك
                </span>
                <span className="text-xs text-muted-foreground font-medium leading-none mt-1">
                  دولة الإمارات العربية المتحدة
                </span>
              </div>
            </Link>

            <p className="max-w-md text-xs sm:text-sm leading-relaxed text-muted-foreground">
              منصة رقمية مستقلة وغير تابعة لأي جهة حكومية لتوثيق وتنظيم الشكاوى ضد المنشآت التجارية في دولة الإمارات، لتسهيل متابعتها وإيصالها للجهات المختصة بوضوح وسرعة.
            </p>
          </div>

          {/* 2. روابط سريعة */}
          <nav aria-label="روابط سريعة">
            <h3 className="inline-flex rounded-full bg-gold-light px-3.5 py-1 text-xs font-bold text-primary">
              روابط سريعة
            </h3>
            <ul className="mt-4 space-y-1 text-xs sm:text-sm text-muted-foreground font-medium">
              <li>
                <Link to="/about" className={linkClass}>
                  من نحن
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className={linkClass}>
                  كيف تعمل المنصة
                </Link>
              </li>
              <li>
                <Link to="/faq" className={linkClass}>
                  الأسئلة الشائعة
                </Link>
              </li>
              <li>
                <Link to="/contact" className={linkClass}>
                  تواصل معنا
                </Link>
              </li>
            </ul>
          </nav>

          {/* 3. روابط قانونية وتواصل */}
          <nav aria-label="روابط قانونية">
            <h3 className="inline-flex rounded-full bg-gold-light px-3.5 py-1 text-xs font-bold text-primary">
              قانوني وتواصل
            </h3>
            <ul className="mt-4 space-y-1 text-xs sm:text-sm text-muted-foreground font-medium">
              <li>
                <Link to="/privacy" className={linkClass}>
                  سياسة الخصوصية
                </Link>
              </li>
              <li>
                <Link to="/terms" className={linkClass}>
                  الشروط والأحكام
                </Link>
              </li>
              <li className="pt-3">
                <a
                  href="mailto:emirate-right@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-xs text-secondary-foreground shadow-soft transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                  dir="ltr"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="font-mono font-medium">emirate-right@gmail.com</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>

        {/* الشريط السفلي لحقوق الملكية وإخلاء المسؤولية */}
        <div className="border-t border-border bg-card/70">
          <div className="flex flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-muted-foreground sm:px-10 md:flex-row">
            <p>© {currentYear} منصة حماية المستهلك. جميع الحقوق محفوظة.</p>
            <p className="text-center md:text-right">
              منصة مستقلة لتوثيق الشكاوى — غير تابعة لأي جهة حكومية ولا تمثل أي جهة رسمية في دولة الإمارات.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}