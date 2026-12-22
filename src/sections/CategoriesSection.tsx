import {
  Smartphone,
  ShoppingCart,
  Building2,
  Plane,
  CreditCard,
  Wrench,
  Truck,
  Users,
  type LucideIcon,
} from "lucide-react";

export interface CategoryItem {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export const categories: CategoryItem[] = [
  {
    icon: Smartphone,
    title: "شكاوى الاتصالات والإنترنت",
    desc: "عقود الهواتف، مشاكل التغطية، ورسوم الخدمات المضافة بدون إذن.",
  },
  {
    icon: ShoppingCart,
    title: "التسوق الإلكتروني والمتاجر",
    desc: "المتاجر الإلكترونية، التأخر في التوصيل، وسياسات الإرجاع المضللة.",
  },
  {
    icon: Building2,
    title: "العقارات والوساطة التجارية",
    desc: "خلافات شركات إدارة العقارات، الرسوم الإدارية، وعقود الوساطة.",
  },
  {
    icon: Plane,
    title: "السفر والحجوزات السياحية",
    desc: "إلغاء وتأخير الرحلات، مشكلات حجوزات الفنادق، والشركات السياحية.",
  },
  {
    icon: CreditCard,
    title: "البنوك والخدمات المالية",
    desc: "الرسوم المجحفة، المعاملات غير المصرح بها، والخدمات المصرفية.",
  },
  {
    icon: Wrench,
    title: "الصيانة والخدمات المنزلية",
    desc: "عقود الصيانة، الأجهزة الكهربائية، والخدمات الفنية غير المطابقة.",
  },
  {
    icon: Truck,
    title: "تطبيقات التوصيل والنقل",
    desc: "تطبيقات التوصيل الذكية، طلبات الطعام، وخدمات النقل الخاص.",
  },
  {
    icon: Users,
    title: "خدمات القطاع الخاص الأخرى",
    desc: "الشكاوى العامة ضد الشركات والمراكز التجارية الخاصة بالدولة.",
  },
];

export function CategoriesSection() {
  return (
    <section className="relative bg-background py-16 md:py-24 text-foreground dir-rtl text-right">
      <div className="container-page">
        {/* العنوان في المنتصف */}
        <div className="mx-auto max-w-2xl flex flex-col items-center text-center gap-3">
          <span className="inline-flex items-center rounded-full bg-gold-light px-4 py-1.5 text-xs sm:text-sm font-semibold text-primary">
            القطاعات المشمولة
          </span>
          <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl text-foreground tracking-tight">
            مجالات الشكاوى التجارية
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            نغطي مختلف القطاعات التجارية الخاصة لتنظيم وتوثيق الشكاوى وتوضيح بياناتها قبل رفعها للجهات المختصة.
          </p>
        </div>

        {/* شبكة بطاقات منفصلة بزوايا دائرية */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {categories.map((c, idx) => {
            const Icon = c.icon;
            return (
              <article
                key={idx}
                className="group relative flex flex-col rounded-3xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-surface hover:shadow-card"
              >
                {/* أيقونة داخل دائرة */}
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-surface border border-border text-primary transition-colors duration-300 group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground group-hover:shadow-glow">
                  <Icon className="h-6 w-6 shrink-0" aria-hidden="true" />
                </div>

                {/* عنوان الشكوى */}
                <h3 className="mt-5 text-base font-bold text-foreground leading-snug">
                  {c.title}
                </h3>

                {/* الشرح */}
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  {c.desc}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
