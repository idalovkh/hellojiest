import { useId } from "react";
import { Link } from "react-router-dom";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import type { ConsentValues } from "./useConsent";

/**
 * Два обязательных чекбокса согласия под формой заявки.
 *
 * Мобильная адаптация: каждая строка — отдельная тач-цель высотой не меньше
 * 44px, квадрат увеличен до 20px, текст переносится и не сжимает контейнер.
 */
export type ConsentFieldsProps = {
  values: ConsentValues;
  onChange: (field: keyof ConsentValues, value: boolean) => void;
  disabled?: boolean;
  /** Подсветить, если пользователь попытался отправить форму без отметок. */
  invalid?: boolean;
  /** Тёмная подложка (формы на градиентном фоне). */
  tone?: "default" | "onDark";
  className?: string;
};

type RowProps = {
  id: string;
  checked: boolean;
  onCheckedChange: (value: boolean) => void;
  disabled?: boolean;
  invalid?: boolean;
  onDark: boolean;
  children: React.ReactNode;
};

function ConsentRow({ id, checked, onCheckedChange, disabled, invalid, onDark, children }: RowProps) {
  return (
    <label
      htmlFor={id}
      className="-mx-1 flex min-h-[44px] w-full cursor-pointer touch-manipulation items-start gap-3 rounded-xl px-1 py-1.5"
    >
      <Checkbox
        id={id}
        checked={checked}
        onCheckedChange={(value) => onCheckedChange(value === true)}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        className={cn(
          "mt-0.5 h-5 w-5 shrink-0 rounded-[6px]",
          onDark && "border-white/50 data-[state=checked]:bg-white data-[state=checked]:text-primary",
          invalid && !checked && "border-destructive",
        )}
      />
      <span
        className={cn(
          "min-w-0 text-[13px] leading-snug sm:text-xs",
          onDark ? "text-white/70" : "text-muted-foreground",
        )}
      >
        {children}
      </span>
    </label>
  );
}

export function ConsentFields({
  values,
  onChange,
  disabled,
  invalid,
  tone = "default",
  className,
}: ConsentFieldsProps) {
  const id = useId();
  const onDark = tone === "onDark";
  const linkClass = cn("underline underline-offset-2", onDark ? "hover:text-white" : "hover:text-foreground");
  // Ссылки открываем в новой вкладке и гасим всплытие, чтобы клик по ссылке
  // не переключал чекбокс, внутри метки которого она лежит.
  const stop = (e: React.MouseEvent) => e.stopPropagation();

  return (
    <div className={cn("w-full", className)}>
      <div
        className={cn(
          "space-y-0.5 rounded-xl transition-colors",
          invalid && !(values.data && values.policy) && "bg-destructive/5",
        )}
      >
        <ConsentRow
          id={`${id}-data`}
          checked={values.data}
          onCheckedChange={(value) => onChange("data", value)}
          disabled={disabled}
          invalid={invalid}
          onDark={onDark}
        >
          Я&nbsp;даю{" "}
          <Link to="/consent" target="_blank" rel="noopener noreferrer" onClick={stop} className={linkClass}>
            согласие на&nbsp;обработку персональных данных
          </Link>
          .
        </ConsentRow>

        <ConsentRow
          id={`${id}-policy`}
          checked={values.policy}
          onCheckedChange={(value) => onChange("policy", value)}
          disabled={disabled}
          invalid={invalid}
          onDark={onDark}
        >
          Я&nbsp;ознакомлен(-а) и&nbsp;принимаю{" "}
          <Link to="/privacy" target="_blank" rel="noopener noreferrer" onClick={stop} className={linkClass}>
            политику конфиденциальности
          </Link>
          .
        </ConsentRow>
      </div>

      {invalid && !(values.data && values.policy) && (
        <p role="alert" className="mt-1 pl-8 text-[13px] leading-snug text-destructive sm:text-xs">
          Отметьте оба пункта&nbsp;— без этого мы&nbsp;не&nbsp;сможем принять заявку.
        </p>
      )}
    </div>
  );
}
