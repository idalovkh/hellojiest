import { useState } from "react";
import { LEGAL_REVISION } from "@/config/legal";

/**
 * Состояние двух обязательных согласий в форме заявки.
 *
 * Согласие на обработку ПД (ст. 9 152-ФЗ) и ознакомление с политикой
 * (ст. 18.1 152-ФЗ) — разные по природе документы, поэтому подтверждаются
 * отдельными отметками. Обе сняты по умолчанию: ч. 1 ст. 9 152-ФЗ запрещает
 * предустановленное согласие.
 *
 * Хук держит состояние и формирует полезную нагрузку для бэкенда, чтобы
 * каждая форма не переписывала одно и то же.
 */
export type ConsentValues = {
  /** Согласие на обработку персональных данных. */
  data: boolean;
  /** Ознакомление с политикой конфиденциальности. */
  policy: boolean;
};

export type ConsentPayload = {
  consent: true;
  consentData: true;
  consentPolicy: true;
  consentAt: string;
  consentRevision: string;
};

export function useConsent() {
  const [values, setValues] = useState<ConsentValues>({ data: false, policy: false });
  const [error, setError] = useState(false);

  const setValue = (field: keyof ConsentValues, value: boolean) => {
    setValues((prev) => {
      const next = { ...prev, [field]: value };
      // Ошибку убираем только когда отмечены обе — иначе подсказка исчезнет
      // после первой галочки, хотя отправить всё ещё нельзя.
      if (next.data && next.policy) setError(false);
      return next;
    });
  };

  const given = values.data && values.policy;

  /** Возвращает false и подсвечивает блок, если отмечено не всё. */
  const validate = () => {
    if (!given) {
      setError(true);
      return false;
    }
    setError(false);
    return true;
  };

  const reset = () => {
    setValues({ data: false, policy: false });
    setError(false);
  };

  /** Поля, которые уходят на бэкенд вместе с заявкой. */
  const buildPayload = (): ConsentPayload => ({
    consent: true,
    consentData: true,
    consentPolicy: true,
    consentAt: new Date().toISOString(),
    consentRevision: LEGAL_REVISION,
  });

  return { values, setValue, error, given, validate, reset, buildPayload };
}
