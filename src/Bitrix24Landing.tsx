const whatsappUrl =
  "https://wa.me/77785252162?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5,%20%D1%85%D0%BE%D1%87%D1%83%20%D0%BE%D0%B1%D1%81%D1%83%D0%B4%D0%B8%D1%82%D1%8C%20%D0%B2%D0%BD%D0%B5%D0%B4%D1%80%D0%B5%D0%BD%D0%B8%D0%B5%20%D0%91%D0%B8%D1%82%D1%80%D0%B8%D0%BA%D1%8124";
const contactEmail = "armanimoney@gmail.com";

const tools = [
  {
    label: "01",
    title: "Совместная работа",
    text: "Чаты, видеозвонки, календарь, новости и документы — в одном рабочем пространстве. Настроим понятный порядок работы команды.",
    image: "./assets/tasks.webp",
    alt: "Интерфейс задач Битрикс24",
  },
  {
    label: "02",
    title: "Задачи и проекты",
    text: "Поставим задачи, сроки и ответственных. Команда увидит следующий шаг, а руководитель — ход работы по проектам.",
    image: "./assets/tasks.webp",
    alt: "Задачи и проекты в Битрикс24",
  },
  {
    label: "03",
    title: "CRM",
    text: "Соберём обращения и сделки в единую CRM: карточки клиентов, воронки, история общения и прозрачный контроль продаж.",
    image: "./assets/crm.webp",
    alt: "CRM Битрикс24",
  },
  {
    label: "04",
    title: "Автоматизация бизнеса",
    text: "Настроим путь документов и задач: согласование, счёт, договор, уведомления и передача на следующий этап без ручной рутины.",
    image: "./assets/automation.webp",
    alt: "Автоматизация бизнеса в Битрикс24",
  },
  {
    label: "05",
    title: "Контакт-центр",
    text: "Подключим сайт, телефонию, e-mail и мессенджеры. Каждое обращение попадёт в CRM, а менеджер не потеряет контекст.",
    image: "./assets/contact-center.webp",
    alt: "Контакт-центр Битрикс24",
  },
  {
    label: "06",
    title: "Триггеры в продажах",
    text: "Настроим роботов и триггеры для отдела продаж: после заявки, звонка, смены стадии или паузы в работе с клиентом.",
    image: "./assets/robots.webp",
    alt: "Роботы и триггеры в Битрикс24",
  },
  {
    label: "07",
    title: "Сайты",
    text: "Создадим посадочную страницу или сайт внутри Битрикс24 и свяжем формы с CRM, чтобы обращения сразу попадали в работу.",
    image: "./assets/sites.webp",
    alt: "Конструктор сайтов Битрикс24",
  },
  {
    label: "08",
    title: "Интернет-магазины",
    text: "Поможем организовать каталог, заказы и работу с клиентами в одном контуре — от оформления заказа до передачи в продажи.",
    image: "./assets/shops.webp",
    alt: "Интернет-магазин в Битрикс24",
  },
  {
    label: "09",
    title: "Мобильное приложение",
    text: "Команда сможет работать с CRM, задачами и чатами с телефона: отвечать клиентам и не выпадать из процессов в дороге.",
    image: "./assets/mobile-crm.webp",
    alt: "Мобильная CRM Битрикс24",
  },
  {
    label: "10",
    title: "ИИ-помощник",
    text: "Покажем, где CoPilot сэкономит время: поможет с текстом, резюме звонка, заполнением CRM и рабочим контекстом.",
    image: "./assets/copilot.webp",
    alt: "CoPilot в Битрикс24",
  },
];

const steps = [
  {
    n: "1",
    title: "Разбираем процессы",
    text: "Смотрим, как сейчас приходят обращения, ставятся задачи и проходят документы.",
  },
  {
    n: "2",
    title: "Собираем сценарий",
    text: "Выбираем нужные инструменты Битрикс24 и согласовываем, как ими будет пользоваться команда.",
  },
  {
    n: "3",
    title: "Настраиваем систему",
    text: "Подключаем каналы, настраиваем CRM, задачи, автоматизацию и роли сотрудников.",
  },
  {
    n: "4",
    title: "Показываем команде",
    text: "Объясняем логику работы, отвечаем на вопросы и донастраиваем сценарий по реальным задачам.",
  },
];

export default function Bitrix24Landing() {
  return (
    <div className="glavny bitrix24">
      <a className="glavny-skip" href="#main">
        Перейти к содержанию
      </a>

      <header className="glavny-header">
        <a className="glavny-logo" href="../" aria-label="odd — на главную">
          <img src="../assets/odd_lgo.png" alt="odd Consult" width="1000" height="300" fetchPriority="high" />
        </a>
        <nav className="glavny-nav" aria-label="Разделы страницы">
          <a href="#tools">Возможности</a>
          <a href="#process">Внедрение</a>
          <a href="#custom">Под ваш бизнес</a>
        </nav>
        <div className="bitrix24-header-contacts">
          <a className="bitrix24-header-email" href={`mailto:${contactEmail}`}>
            {contactEmail}
          </a>
          <a className="glavny-header-cta" href={whatsappUrl}>
            WhatsApp
          </a>
        </div>
      </header>

      <main id="main">
        <section className="glavny-hero">
          <span className="glavny-shape glavny-shape--circle glavny-hero-circle" aria-hidden="true" />
          <div className="glavny-hero-copy">
            <p className="glavny-kicker">Битрикс24 · CRM · Автоматизация</p>
            <h1 className="glavny-hero-title">
              Внедрим
              <br />
              <span className="glavny-accent-mark">Битрикс24.</span>
            </h1>
            <p className="glavny-lead">
              Битрикс24 — это единое пространство для совместной работы, задач, CRM, общения с клиентами и автоматизации процессов. Настроим только то, что нужно вашему бизнесу.
            </p>
            <div className="glavny-actions">
              <a className="glavny-btn glavny-btn--primary" href={whatsappUrl}>
                Обсудить внедрение
              </a>
              <span className="glavny-price">Подберём сценарий под ваш бизнес</span>
            </div>
          </div>

          <div className="glavny-hero-visual">
            <figure className="bitrix24-hero-shot">
              <img src="./assets/crm.webp" alt="CRM Битрикс24: работа со сделками" />
            </figure>
            <span className="glavny-tag glavny-tag--wa">CRM</span>
            <span className="glavny-tag glavny-tag--ai">Битрикс24</span>
          </div>
        </section>

        <section className="glavny-band">
          <span className="glavny-shape glavny-shape--square glavny-band-square" aria-hidden="true" />
          <p className="glavny-index glavny-index--light">Что такое Битрикс24</p>
          <h2 className="glavny-band-title">
            Рабочее пространство для команды и клиентов.
          </h2>
          <p className="glavny-band-text">
            Битрикс24 объединяет внутреннюю работу компании и работу с клиентами. В одной системе можно вести задачи, проекты и документы, принимать обращения, вести CRM и автоматизировать повторяющиеся действия.
          </p>
        </section>

        <section className="glavny-section" id="tools">
          <span className="glavny-shape glavny-shape--ring glavny-services-ring" aria-hidden="true" />
          <div className="glavny-head">
            <p className="glavny-index">Возможности</p>
            <h2 className="glavny-h2">Настроим нужные инструменты.</h2>
          </div>
          <div className="bitrix24-features">
            {tools.map((tool) => (
              <article className="glavny-tile bitrix24-feature" key={tool.label}>
                <figure className="bitrix24-feature-media">
                  <img src={tool.image} alt={tool.alt} loading="lazy" />
                </figure>
                <div className="bitrix24-feature-copy">
                  <span className="glavny-tile-num">{tool.label}</span>
                  <h3 className="glavny-tile-title">{tool.title}</h3>
                  <p className="glavny-tile-text">{tool.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="glavny-process" id="process">
          <div className="glavny-head">
            <p className="glavny-index">Как внедряем</p>
            <h2 className="glavny-h2">Не просто включим функции — выстроим работу.</h2>
          </div>
          <ol className="glavny-steps">
            {steps.map((step) => (
              <li className="glavny-step" key={step.n}>
                <span className="glavny-step-num">{step.n}</span>
                <div>
                  <h3 className="glavny-step-title">{step.title}</h3>
                  <p className="glavny-step-text">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="glavny-final" id="custom">
          <span className="glavny-shape glavny-shape--circle glavny-final-circle" aria-hidden="true" />
          <p className="glavny-index">Под ваш бизнес</p>
          <h2 className="glavny-final-title">Реализуем и кастомный сценарий.</h2>
          <p className="glavny-final-text">
            Если типовой настройки недостаточно, разберём ваши бизнес-потребности и реализуем отдельный сценарий: от логики процессов и автоматизации до интеграций и понятного маршрута для сотрудников.
          </p>
          <div className="glavny-actions">
            <a className="glavny-btn glavny-btn--primary glavny-btn--lg" href={whatsappUrl}>
              Рассказать о задаче
            </a>
            <a className="glavny-price" href="../">
              На главную odd.kz
            </a>
          </div>
        </section>

        <footer className="glavny-footer" aria-label="Контакты">
          <p className="glavny-footer-title">Внедрение и настройка Битрикс24</p>
          <address className="glavny-contact">
            <div className="bitrix24-contact-group">
              <a href="tel:+77785252162">+7&nbsp;778&nbsp;525&nbsp;21&nbsp;62</a>
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </div>
            <div className="bitrix24-contact-group">
              <span>Сарыарка 1б, Астана, Казахстан</span>
              <span>odd Consult</span>
            </div>
          </address>
        </footer>
      </main>
    </div>
  );
}
