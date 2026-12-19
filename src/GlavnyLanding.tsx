const whatsappUrl =
  "https://wa.me/77785252162?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5,%20%D0%BF%D0%B8%D1%88%D1%83%20%D1%81%20%D1%81%D0%B0%D0%B9%D1%82%D0%B0%20odd.kz";

const services = [
  {
    label: "01",
    title: "CRM, которую ведут",
    text: "Система помогает, а не отнимает часы на заполнение. Менеджер звонит и встречается — не возит мышкой по полям.",
  },
  {
    label: "02",
    title: "Клиентов не забываете",
    text: "Каждый после первой покупки идёт ко второй и третьей. Растёт LTV, а не только база контактов.",
  },
  {
    label: "03",
    title: "ИИ снимает рутину",
    text: "Анализируем коммуникации отдела продаж: где менеджер не перезвонил и на каком шаге сорвалась сделка.",
  },
  {
    label: "04",
    title: "Аналитика по кабинетам",
    text: "Сводим данные по всем рекламным кабинетам. Видно, куда тратить бюджет — без гаданий по ощущениям.",
  },
];

const steps = [
  {
    n: "1",
    title: "Созвон и аудит",
    text: "Разбираем, где теряются заявки. Показываем живую CRM до того, как вы платите.",
  },
  {
    n: "2",
    title: "Готовая система под нишу",
    text: "Не строим с нуля — берём систему из похожего бизнеса и адаптируем под вас.",
  },
  {
    n: "3",
    title: "Внедрение от 2 дней",
    text: "На второй рабочий день вы уже пользуетесь.",
  },
  {
    n: "4",
    title: "Адаптация 1–2 недели",
    text: "Донастраиваем воронки под ваши процессы. Дальше правите всё под себя.",
  },
];

const objections = [
  {
    title: "«Менеджеры забросят CRM»",
    text: "Мы сами руководили отделами и знаем, где система превращается во вторую работу. Не доводим до этого.",
  },
  {
    title: "«Это долго»",
    text: "Базовое внедрение — от 2 рабочих дней. Дальше пользуетесь и параллельно донастраиваете.",
  },
  {
    title: "«Заплатим и останемся одни»",
    text: "При комплексном обслуживании за вами закреплён персональный менеджер по CRM и приоритетная поддержка.",
  },
  {
    title: "«А если сделаете не то?»",
    text: "Не сделали по согласованному ТЗ — возвращаем деньги за интеграцию. Риск на нас.",
  },
];

const niches = [
  "Автосалоны",
  "Цветочный ритейл",
  "Производство",
  "Супермаркеты",
  "Детские центры",
  "B2B-поставки",
  "Бухгалтерия",
  "IT-услуги",
];

export default function GlavnyLanding() {
  return (
    <div className="glavny">
      <a className="glavny-skip" href="#main">
        Перейти к содержанию
      </a>

      <header className="glavny-header">
        <a className="glavny-logo" href="./" aria-label="odd">
          <img src="./assets/odd_lgo.png" alt="odd Consult" width="1000" height="300" fetchPriority="high" />
        </a>
        <nav className="glavny-nav" aria-label="Разделы">
          <a href="#services">Что делаем</a>
          <a href="#process">Как внедряем</a>
          <a href="#trust">Кейсы</a>
          <a href="./bitrix24/">О Битрикс24</a>
        </nav>
        <a className="glavny-header-cta" href={whatsappUrl}>
          WhatsApp
        </a>
      </header>

      <main id="main">
        {/* HERO — сначала вывод: порядок за 2 дня */}
        <section className="glavny-hero">
          <span className="glavny-shape glavny-shape--circle glavny-hero-circle" aria-hidden="true" />
          <div className="glavny-hero-copy">
            <p className="glavny-kicker">CRM · AI · Контроль продаж</p>
            <h1 className="glavny-hero-title">
              Порядок в продажах.
              <br />
              <span className="glavny-accent-mark">От 2х дней.</span>
            </h1>
            <p className="glavny-lead">
              Бизнес вырос — и часть заявок теряется. Настраиваем CRM, которая помогает
              менеджерам, а не превращается во вторую работу.
            </p>
            <div className="glavny-actions">
              <a className="glavny-btn glavny-btn--primary" href={whatsappUrl}>
                Обсудить стоимость
              </a>
              <span className="glavny-price">От 9000 в месяц за пользователя</span>
            </div>
            <p className="glavny-guarantee">
              Не сделали по согласованному ТЗ — вернём деньги за интеграцию.
            </p>
          </div>

          <div className="glavny-hero-visual" aria-hidden="true">
            <div className="glavny-card">
              <div className="glavny-card-dots">
                <span />
                <span />
                <span />
              </div>
              <div className="glavny-card-stats">
                <div>
                  <strong>184</strong>
                  <span>заявки</span>
                </div>
                <div>
                  <strong>17</strong>
                  <span>без ответа</span>
                </div>
                <div>
                  <strong>4</strong>
                  <span>канала</span>
                </div>
              </div>
              <div className="glavny-card-bars">
                <span style={{ "--w": "96%" } as React.CSSProperties} />
                <span style={{ "--w": "70%" } as React.CSSProperties} />
                <span style={{ "--w": "44%" } as React.CSSProperties} />
              </div>
            </div>
            <span className="glavny-tag glavny-tag--wa">WhatsApp</span>
            <span className="glavny-tag glavny-tag--ai">AI</span>
          </div>
        </section>

        {/* ПОЧЕМУ МЫ — вывод: мы продажники */}
        <section className="glavny-band">
          <span className="glavny-shape glavny-shape--square glavny-band-square" aria-hidden="true" />
          <p className="glavny-index glavny-index--light">Почему мы</p>
          <h2 className="glavny-band-title">
            Мы действующие
            <br />
            <span>продажники&nbsp;и маркетологи.</span>
          </h2>
          <p className="glavny-band-text">
            В команде не только IT-специалисты, но и те, кто работают в продажах каждый
            день. Настраиваем CRM, которая помогает продавать больше.
          </p>
        </section>

        {/* УСЛУГИ — вывод: контроль, не функции */}
        <section className="glavny-section" id="services">
          <span className="glavny-shape glavny-shape--ring glavny-services-ring" aria-hidden="true" />
          <div className="glavny-head">
            <p className="glavny-index">Что вы получаете</p>
            <h2 className="glavny-h2">Контроль, а не набор функций.</h2>
          </div>
          <div className="glavny-grid">
            {services.map((s) => (
              <article className="glavny-tile" key={s.label}>
                <span className="glavny-tile-num">{s.label}</span>
                <h3 className="glavny-tile-title">{s.title}</h3>
                <p className="glavny-tile-text">{s.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ПРОЦЕСС — вывод: пользуетесь на 2-й день */}
        <section className="glavny-process" id="process">
          <div className="glavny-head">
            <p className="glavny-index">Как проходит внедрение</p>
            <h2 className="glavny-h2">Пользуетесь уже на второй день.</h2>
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

        {/* ВОЗРАЖЕНИЯ */}
        <section className="glavny-section glavny-section--soft">
          <span className="glavny-shape glavny-shape--circle glavny-obj-circle" aria-hidden="true" />
          <div className="glavny-head">
            <p className="glavny-index">А что если…</p>
            <h2 className="glavny-h2">Предоставляем гарантию.</h2>
          </div>
          <div className="glavny-grid glavny-grid--2">
            {objections.map((o) => (
              <article className="glavny-tile glavny-tile--plain" key={o.title}>
                <h3 className="glavny-obj-title">{o.title}</h3>
                <p className="glavny-tile-text">{o.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ДОВЕРИЕ / КЕЙСЫ */}
        <section className="glavny-trust" id="trust">
          <span className="glavny-shape glavny-shape--ring glavny-trust-ring" aria-hidden="true" />
          <div className="glavny-trust-copy">
            <p className="glavny-index">Кейсы</p>
            <h2 className="glavny-h2">Нас выбирают, когда нельзя терять заявки.</h2>
            <p className="glavny-trust-text">
              Внедряли CRM там, где каждый пропущенный контакт быстро превращается в
              потерянные деньги. У нас есть готовые системы под вашу специфику.
            </p>
          </div>
          <ul className="glavny-niches">
            {niches.map((niche) => (
              <li key={niche}>{niche}</li>
            ))}
          </ul>
        </section>

        {/* ПАРТНЁРЫ + БОНУСЫ */}
        <section className="glavny-partners">
          <div className="glavny-partners-logos" aria-label="Партнёры">
            <span>amoCRM</span>
            <a href="./bitrix24/" aria-label="О внедрении Битрикс24">
              Битрикс24
            </a>
          </div>
          <div className="glavny-partners-copy">
            <h2 className="glavny-h2 glavny-h2--invert">Официальные партнёры.</h2>
            <p className="glavny-partners-text">
              Для вас это бонусные тарифы и возможность получать официальный сервис.
            </p>
          </div>
        </section>

        {/* ФИНАЛ */}
        <section className="glavny-final">
          <span className="glavny-shape glavny-shape--circle glavny-final-circle" aria-hidden="true" />
          <p className="glavny-index">Следующий шаг</p>
          <h2 className="glavny-final-title">
            Клиент написал — и не дождался ответа. Сколько таких за эту неделю?
          </h2>
          <p className="glavny-final-text">
            На созвоне покажем на живой CRM, где именно утекают заявки, и за 2 дня
            настроим так, чтобы ни один лид не выпадал. Каждая неделя без системы — это
            клиенты, которые ушли к конкуренту.
          </p>
          <a className="glavny-btn glavny-btn--primary glavny-btn--lg" href={whatsappUrl}>
            Написать Арману в WhatsApp
          </a>
        </section>

        <footer className="glavny-footer" aria-label="Контакты">
          <p className="glavny-footer-title">Менеджер по интеграции Арман</p>
          <address className="glavny-contact">
            <a href="tel:+77785252162">+7&nbsp;778&nbsp;525&nbsp;21&nbsp;62</a>
            <a href="mailto:armanimoney@gmail.com">armanimoney@gmail.com</a>
            <span>Астана, Казахстан</span>
            <span>Сарыарка 1 Б</span>
            <span>odd Consult</span>
          </address>
        </footer>
      </main>
    </div>
  );
}
