import type { ReactNode } from "react";

/**
 * Типографика юридических страниц (политика, согласие).
 *
 * Вынесено в отдельный компонент, чтобы политика и согласие выглядели
 * одинаково и чтобы мобильная адаптация правилась в одном месте:
 * на телефоне размер текста уменьшается, заголовки не липнут к абзацам,
 * длинные URL и email переносятся вместо горизонтального скролла страницы.
 */
export function LegalNotice({ children }: { children: ReactNode }) {
  return (
    <div
      className="
        prose prose-sm sm:prose-base max-w-none break-words text-muted-foreground
        [&_h2]:mb-2 [&_h2]:mt-7 [&_h2]:scroll-mt-24 [&_h2]:text-base [&_h2]:font-bold [&_h2]:text-foreground sm:[&_h2]:mb-3 sm:[&_h2]:mt-9 sm:[&_h2]:text-xl
        [&_h3]:mb-2 [&_h3]:mt-5 [&_h3]:text-[15px] [&_h3]:font-semibold [&_h3]:text-foreground sm:[&_h3]:text-lg
        [&_p]:my-3 [&_p]:leading-relaxed sm:[&_p]:my-4
        [&_ul]:my-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 sm:[&_ul]:pl-6
        [&_li]:leading-relaxed [&_li]:marker:text-muted-foreground/50
        [&_a]:break-words [&_a]:text-foreground [&_a]:decoration-border
        [&_strong]:text-foreground
        [&_table]:my-4 [&_table]:block [&_table]:overflow-x-auto
      "
    >
      {children}
    </div>
  );
}
