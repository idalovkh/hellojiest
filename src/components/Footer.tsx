import { Link } from "react-router-dom";
import { Mail, Clock } from "lucide-react";
import { BrandMark } from "@/components/brand/BrandMark";
import { cn } from "@/lib/utils";

const navColumns = [
  {
    title: "Школа",
    links: [
      { label: "О нас", href: "#about" },
      { label: "Отзывы", href: "#reviews" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Обучение",
    links: [
      { label: "Занятия в паре", href: "#pricing" },
      { label: "Для детей", href: "#pricing" },
    ],
  },
  {
    title: "Документы",
    links: [
      // Внутренние роуты, а не якоря: рендерятся через <Link>, чтобы
      // переход на страницу документа не перезагружал приложение.
      { label: "Политика конфиденциальности", to: "/privacy" },
      { label: "Согласие на обработку ПД", to: "/consent" },
    ],
  },
];

export function Footer({ className }: { className?: string }) {
  return (
    <footer className={cn("bg-white border-t border-border", className)} role="contentinfo">
      <div className="container mx-auto py-10 sm:py-12 lg:py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:grid-cols-5 lg:gap-16">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="inline-block mb-5">
              <BrandMark size="lg" layout="stacked" />
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Онлайн-школа английского языка. Подготовка к IELTS / Cambridge.
            </p>
          </div>

          {navColumns.map((col) => (
            <div key={col.title}>
              <h4 className="font-display font-bold text-sm uppercase tracking-wider text-muted-foreground/60 mb-4">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => {
                  const linkClass =
                    "block py-2.5 min-h-[44px] flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 touch-manipulation -my-2.5";
                  return (
                    <li key={link.label}>
                      {"to" in link ? (
                        <Link to={link.to} className={linkClass}>
                          {link.label}
                        </Link>
                      ) : (
                        <a href={link.href} className={linkClass}>
                          {link.label}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-muted-foreground/60 mb-4">
              Контакты
            </h4>
            <ul className="space-y-3.5">
              <li>
                <a href="mailto:support@hellojiest.com" className="flex items-center gap-2.5 py-2 min-h-[44px] text-sm text-muted-foreground hover:text-foreground transition-colors touch-manipulation -my-2 whitespace-nowrap">
                  <Mail size={15} className="shrink-0 text-primary" />
                  support@hellojiest.com
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-muted-foreground whitespace-nowrap">
                <Clock size={15} className="shrink-0 text-primary" />
                Пн–Пт, 10:00–20:00
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container mx-auto py-4 sm:py-5 text-center text-xs text-muted-foreground">
          <p className="inline-flex flex-wrap items-baseline justify-center gap-x-1 gap-y-0.5">
            <span>© {new Date().getFullYear()}</span>
            <a
              href="https://hellojiest.com"
              className="font-medium text-foreground/80 hover:text-foreground transition-colors"
            >
              hellojiest.com
            </a>
            <span>. Все права защищены.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
