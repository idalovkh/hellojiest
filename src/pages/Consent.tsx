import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useWhitePageBackground } from "@/hooks/use-white-page-background";
import { brandPageTitle } from "@/lib/brand";
import { LegalNotice } from "@/components/legal/LegalNotice";
import { OPERATOR, SITE, LEGAL_REVISION, PROCESSED_DATA, DATA_RECIPIENTS } from "@/config/legal";

/**
 * Текст согласия, которое пользователь даёт чекбоксом в форме заявки.
 *
 * Отдельный документ нужен потому, что политика конфиденциальности (ст. 18.1
 * 152-ФЗ) и согласие субъекта (ст. 9 152-ФЗ) — это два разных документа
 * с разным назначением. Согласие должно содержать конкретный перечень данных,
 * целей, действий и третьих лиц.
 */
/** Реквизиты в скобках — только те, что заполнены в конфиге. */
const operatorRequisites = (() => {
  const parts = [
    OPERATOR.inn && `ИНН ${OPERATOR.inn}`,
    OPERATOR.ogrnip && `ОГРНИП ${OPERATOR.ogrnip}`,
    OPERATOR.address && `адрес: ${OPERATOR.address}`,
  ].filter(Boolean);
  return parts.length ? ` (${parts.join(", ")})` : "";
})();

const Consent = () => {
  useWhitePageBackground();

  useEffect(() => {
    document.title = brandPageTitle("Согласие на обработку персональных данных");
  }, []);

  return (
    <div className="min-h-screen min-h-screen-ios bg-white">
      <Navbar />
      <main className="container mx-auto max-w-3xl py-12 sm:py-16 lg:py-24">
        <h1 className="mb-3 font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
          Согласие на&nbsp;обработку персональных данных
        </h1>
        <p className="mb-6 text-sm text-muted-foreground sm:mb-8">
          Редакция от&nbsp;{new Date(LEGAL_REVISION).toLocaleDateString("ru-RU")}
        </p>

        <LegalNotice>
          <p>
            Настоящим я, заполняя форму на&nbsp;сайте {SITE.url}, свободно, своей волей и&nbsp;в&nbsp;своём интересе
            даю согласие {`${OPERATOR.fullNameDative}${operatorRequisites}`}, далее&nbsp;— Оператор,
            на&nbsp;обработку моих персональных данных на&nbsp;условиях, изложенных ниже.
          </p>

          <h2>1. Перечень персональных данных</h2>
          <p>Согласие даётся на&nbsp;обработку следующих персональных данных:</p>
          <ul>
            {PROCESSED_DATA.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            Специальные категории персональных данных и&nbsp;биометрические персональные данные Оператором
            не&nbsp;обрабатываются.
          </p>

          <h2>2. Цели обработки</h2>
          <ul>
            <li>обработка заявки и&nbsp;обратная связь по&nbsp;указанным мной контактам;</li>
            <li>запись на&nbsp;бесплатный пробный урок и&nbsp;подбор программы обучения;</li>
            <li>предоставление результатов пройденного на&nbsp;сайте теста и&nbsp;рекомендаций по&nbsp;ним;</li>
            <li>заключение и&nbsp;исполнение договора об&nbsp;оказании услуг обучения;</li>
          </ul>

          <h2>3. Перечень действий с&nbsp;персональными данными</h2>
          <p>
            Введённые мной данные не&nbsp;сохраняются на&nbsp;сайте и&nbsp;не&nbsp;помещаются в&nbsp;базу данных
            сайта: заявка передаётся Оператору и&nbsp;далее хранится только у&nbsp;него.
          </p>
          <p>
            Сбор, запись, систематизация, накопление, хранение, уточнение (обновление, изменение), извлечение,
            использование, передача (предоставление, доступ) лицам, указанным в&nbsp;разделе&nbsp;4, блокирование,
            обезличивание, удаление и&nbsp;уничтожение. Обработка осуществляется как&nbsp;с&nbsp;использованием
            средств автоматизации, так&nbsp;и&nbsp;без их&nbsp;использования.
          </p>

          <h2>4. Передача персональных данных третьим лицам</h2>
          <p>Я&nbsp;согласен(-на) на&nbsp;передачу моих персональных данных следующим лицам и&nbsp;в&nbsp;следующих целях:</p>
          <ul>
            {DATA_RECIPIENTS.map((recipient) => (
              <li key={recipient.name}>
                <strong>{recipient.name}</strong>&nbsp;— {recipient.purpose}.
              </li>
            ))}
          </ul>

          <h2>5. Срок действия согласия и&nbsp;порядок отзыва</h2>
          <p>
            5.1. Согласие действует до&nbsp;достижения целей обработки либо до&nbsp;его отзыва мной.
            Фиксированный срок хранения не&nbsp;установлен: данные удаляются по&nbsp;достижении целей
            или по&nbsp;моему обращению.
          </p>
          <p>
            5.2. Согласие может быть отозвано в&nbsp;любой момент путём направления письменного уведомления
            на&nbsp;адрес электронной почты{" "}
            <a href={`mailto:${OPERATOR.email}`} className="underline underline-offset-2 hover:text-foreground">
              {OPERATOR.email}
            </a>{" "}
            с&nbsp;пометкой «Отзыв согласия на&nbsp;обработку персональных данных».
            {OPERATOR.address
              ? ` Уведомление также может быть направлено почтой по адресу регистрации Оператора (${OPERATOR.address}).`
              : ""}
          </p>
          <p>
            5.3. Оператор прекращает обработку и&nbsp;уничтожает персональные данные в&nbsp;срок,
            установленный законодательством Российской Федерации о&nbsp;персональных данных,
            за&nbsp;исключением случаев, когда обработка допускается законом без согласия субъекта.
          </p>

          <h2>6. Подтверждение</h2>
          <p>
            Я&nbsp;подтверждаю, что мне&nbsp;18&nbsp;лет и&nbsp;более либо согласие дано моим законным
            представителем, и&nbsp;что указанные мной данные достоверны и&nbsp;относятся ко&nbsp;мне лично.
          </p>
          <p>
            Ознакомление с&nbsp;{" "}
            <a href="/privacy" className="underline underline-offset-2 hover:text-foreground">
              политикой в&nbsp;отношении обработки персональных данных
            </a>{" "}
            подтверждается отдельной отметкой в&nbsp;форме заявки: политика описывает, как Оператор
            обрабатывает данные, тогда как настоящий документ&nbsp;— это само согласие на&nbsp;такую обработку.
          </p>
        </LegalNotice>
      </main>
      <Footer className="bg-white" />
    </div>
  );
};

export default Consent;
