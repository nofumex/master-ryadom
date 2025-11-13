import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Calculator, CheckCircle2, Clock3, ShieldCheck, ArrowRightCircle, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyBar from "@/components/StickyBar";
import FloatingCallButton from "@/components/FloatingCallButton";

const Pricing = () => {
  const pricingCategories = [
    {
      title: "Сантехника",
      subtitle: "Типовые заявки до 1 часа",
      priceFrom: "от 800 ₽",
      services: [
        "Замена смесителей и картриджей",
        "Установка раковин, унитазов, душевых",
        "Прочистка канализации и трапов",
        "Поиск и устранение протечек",
      ],
      note: "Материалы подбираем и закупаем по согласованию",
    },
    {
      title: "Электрика",
      subtitle: "Работы по доступу II и выше",
      priceFrom: "от 400 ₽",
      services: [
        "Монтаж и замена розеток, выключателей, УЗО",
        "Сборка щитов, балансировка нагрузки",
        "Подключение светильников, умный дом",
        "Прокладка кабеля и трасс до 50 м",
      ],
      note: "Измерительные протоколы и гарантия до 24 месяцев",
    },
    {
      title: "Сборка мебели",
      subtitle: "Жильё, офисы, коммерческие объекты",
      priceFrom: "от 1 200 ₽",
      services: [
        "Сборка кухонь, шкафов-купе, гардеробов",
        "Монтаж офисных перегородок и рабочих мест",
        "Регулировка и доработка мебели на месте",
        "Крепление навесных модулей и полок",
      ],
      note: "Расчёт по проекту или техническому заданию",
    },
    {
      title: "Замки и двери",
      subtitle: "Сложность любой категории",
      priceFrom: "от 1 000 ₽",
      services: [
        "Установка, врезка, замена замков всех типов",
        "Аварийное вскрытие без повреждений",
        "Установка доводчиков, петель и фурнитуры",
        "Ремонт и регулировка дверных блоков",
      ],
      note: "Работаем с межкомнатными и входными дверями",
    },
  ];

  const bundles = [
    {
      name: "Стандарт",
      label: "Частные клиенты",
      price: "от 1 500 ₽",
      description: "Разовые заявки с выездом мастера и последующей гарантией.",
      features: [
        "Выезд по вашему городу и ближайшим населённым пунктам",
        "Предварительный расчёт по фото и видео",
        "Оплата наличными, картой или переводом",
        "Гарантия до 12 месяцев на работу",
      ],
    },
    {
      name: "Priority",
      label: "Срочные заявки",
      price: "от 2 800 ₽",
      description: "Аварийный выезд в течение 30 минут с приоритетом в очереди.",
      features: [
        "Экипировка и расходники в наличии",
        "Дежурные бригады 24/7",
        "SMS-уведомления о статусе заявки",
        "Расширенная гарантия до 24 месяцев",
      ],
      accent: true,
    },
    {
      name: "Corporate",
      label: "Бизнес и управляющие компании",
      price: "по договору",
      description: "Комплексное обслуживание офисов, ТЦ и жилых комплексов.",
      features: [
        "SLA и регламенты под объект",
        "Личный менеджер и бухгалтерское сопровождение",
        "Плановые осмотры и профилактика",
        "Настройка цифровой отчётности и KPI",
      ],
    },
  ];

  const faqs = [
    {
      question: "Как формируется итоговая стоимость?",
      answer:
        "Мы рассчитываем стоимость по фото или описанию, затем подтверждаем её на месте до начала работ. Если объём меняется, согласуем новую смету до старта.",
    },
    {
      question: "Что включено в выезд мастера?",
      answer:
        "Диагностика, консультация, составление сметы, выполнение работ и уборка зоны. Расходники и материалы можем приобрести самостоятельно по доверенности.",
    },
    {
      question: "Есть ли доплата за срочность?",
      answer:
        "Да, для Priority-заявок действует коэффициент срочности от 30%. Он фиксируется в договоре или подтверждается в мессенджере перед выездом.",
    },
    {
      question: "Как работает гарантия?",
      answer:
        "По завершении работ вы получаете электронный акт и чек. Гарантия входит в стоимость и действует от 3 до 24 месяцев в зависимости от вида работ.",
    },
  ];

  const heroPoints = [
    {
      icon: Calculator,
      title: "Фиксированные сметы",
      subtitle: "Без скрытых платежей и навязанного сервиса",
    },
    {
      icon: Clock3,
      title: "Выезд за 30 минут",
      subtitle: "Работаем по всей России",
    },
    {
      icon: ShieldCheck,
      title: "Гарантия до 24 месяцев",
      subtitle: "На работу и установленные материалы",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        <section className="relative overflow-hidden pt-16 pb-12 sm:pt-20 sm:pb-18 lg:pt-24 lg:pb-22">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-secondary/80 to-primary/85" />
          <div className="relative container mx-auto px-4 sm:px-6">
            <div className="max-w-3xl text-white">
              <span className="inline-flex rounded-full border border-white/40 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/90 backdrop-blur-sm">
                прозрачный прайс
              </span>
              <h1 className="mt-6 text-3xl font-semibold sm:text-4xl lg:text-5xl">
                Стоимость, которую вы видите, — стоимость, которую вы оплачиваете
              </h1>
              <p className="mt-4 text-base text-white/85 sm:text-lg">
                Рассчитываем работы заранее, фиксируем смету и выполняем в согласованные сроки. Все условия подтверждаем
                письменно.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  asChild
                  className="w-full rounded-full bg-white px-7 py-6 text-base font-semibold text-primary shadow-lg hover:bg-white/90 sm:w-auto"
                >
                  <Link to="/call-master">Получить расчёт за 10 минут</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-white/70 bg-white px-7 py-6 text-base font-semibold text-primary shadow-lg transition hover:border-white hover:bg-white/95 sm:w-auto"
                >
                  <a href="https://t.me/ryadom_master" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" />
                    Написать в Telegram
                  </a>
                </Button>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {heroPoints.map((point) => (
                  <div
                    key={point.title}
                    className="flex items-start gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-4 text-sm backdrop-blur"
                  >
                    <div className="rounded-xl bg-white/20 p-2 text-white">
                      <point.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">{point.title}</p>
                      <p className="text-xs text-white/70">{point.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-border/60 bg-background py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-3xl">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary/70">
                  Стоимость по направлениям
                </span>
                <h2 className="mt-4 text-2xl font-semibold sm:text-3xl lg:text-4xl">
                  Базовые тарифы на популярные виды работ
                </h2>
                <p className="mt-4 text-sm text-foreground/70">
                  Точные суммы зависят от сложности, объёма и необходимых материалов. Ознакомьтесь с ориентировочными
                  ставками по ключевым направлениям.
                </p>
              </div>
              <span className="text-xs uppercase tracking-[0.3em] text-foreground/60">
                * цены указаны за работу мастера
              </span>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {pricingCategories.map((category) => (
                <Card
                  key={category.title}
                  className="h-full rounded-3xl border border-border/60 bg-card/80 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <CardHeader className="p-6 pb-4">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <CardTitle className="text-xl font-semibold">{category.title}</CardTitle>
                        <CardDescription className="text-sm text-foreground/60">{category.subtitle}</CardDescription>
                      </div>
                      <div className="rounded-2xl bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
                        {category.priceFrom}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3 px-6 pb-4">
                    {category.services.map((service) => (
                      <div key={service} className="flex items-start gap-3 rounded-2xl bg-primary/5 px-4 py-3 text-sm text-foreground/80">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                        <span>{service}</span>
                      </div>
                    ))}
                  </CardContent>
                  <CardFooter className="px-6 pb-6">
                    <p className="text-xs text-foreground/50">{category.note}</p>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-primary/5 py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary/70">
                Форматы сотрудничества
              </span>
              <h2 className="mt-4 text-2xl font-semibold sm:text-3xl lg:text-4xl">Подберём решение под ваш запрос</h2>
              <p className="mt-4 text-sm text-foreground/70">
                Независимо от того, нужна ли вам разовая услуга или комплексное обслуживание объекта, мы адаптируем
                условия под ваши задачи и бюджет.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {bundles.map((bundle) => (
                <Card
                  key={bundle.name}
                  className={`flex h-full flex-col overflow-hidden rounded-3xl border border-border/50 ${
                    bundle.accent ? "bg-primary text-primary-foreground shadow-xl" : "bg-card/80 shadow-sm"
                  } transition hover:-translate-y-1 hover:shadow-lg`}
                >
                  <CardHeader className="p-6 pb-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <CardTitle className="text-xl font-semibold">{bundle.name}</CardTitle>
                        <CardDescription
                          className={`text-xs uppercase tracking-[0.3em] ${
                            bundle.accent ? "text-white/70" : "text-primary/70"
                          }`}
                        >
                          {bundle.label}
                        </CardDescription>
                      </div>
                      <span
                        className={`rounded-2xl px-4 py-2 text-sm font-semibold ${
                          bundle.accent ? "bg-white/15 text-white" : "bg-primary/10 text-primary"
                        }`}
                      >
                        {bundle.price}
                      </span>
                    </div>
                    <CardDescription className={`mt-4 text-sm ${bundle.accent ? "text-white/80" : "text-foreground/70"}`}>
                      {bundle.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col gap-3 px-6 pb-4">
                    {bundle.features.map((feature) => (
                      <div
                        key={feature}
                        className={`flex items-start gap-3 rounded-2xl px-4 py-3 text-sm ${
                          bundle.accent ? "bg-white/10 text-white" : "bg-primary/5 text-foreground/80"
                        }`}
                      >
                        <CheckCircle2 className={`mt-0.5 h-4 w-4 flex-shrink-0 ${bundle.accent ? "text-white" : "text-primary"}`} />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </CardContent>
                  <CardFooter className="px-6 pb-6">
                    <Link to="/call-master">
                      <Button
                        variant={bundle.accent ? "secondary" : "outline"}
                        className="w-full rounded-full py-5 text-sm font-semibold"
                      >
                        Получить предложение
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-background py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
              <div>
                <h2 className="text-2xl font-semibold sm:text-3xl lg:text-4xl">Частые вопросы</h2>
                <p className="mt-4 text-sm text-foreground/70">
                  Если вы не нашли ответ, оставьте контакты — мы перезвоним и проконсультируем, не обязывая к заказу.
                </p>
                <div className="mt-10 space-y-4">
                  {faqs.map((faq) => (
                    <Card key={faq.question} className="rounded-3xl border border-border/60 bg-card/80 shadow-sm">
                      <CardHeader className="p-6 pb-2">
                        <CardTitle className="text-lg font-semibold text-foreground">{faq.question}</CardTitle>
                      </CardHeader>
                      <CardContent className="px-6 pb-6 text-sm text-foreground/70">
                        {faq.answer}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
              <div className="flex h-full flex-col justify-between gap-6 rounded-3xl bg-primary/10 p-6 sm:p-8">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary/70">
                    Индивидуальный расчёт
                  </span>
                  <h3 className="mt-4 text-xl font-semibold text-foreground sm:text-2xl">
                    Отправьте фото задачи и получите смету в течение 10 минут
                  </h3>
                  <p className="mt-3 text-sm text-foreground/70">
                    Координатор уточнит детали, предложит варианты и закрепит итоговую стоимость до приезда мастера.
                  </p>
                </div>
                <div className="space-y-3">
                  <Button
                    asChild
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-secondary px-7 py-6 text-base font-semibold text-secondary-foreground shadow-lg hover:shadow-xl"
                  >
                    <Link to="/call-master">
                      Отправить заявку
                      <ArrowRightCircle className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-primary/40 bg-white px-7 py-6 text-base font-semibold text-primary transition hover:border-primary/50 hover:bg-white/95"
                  >
                    <a href="https://t.me/ryadom_master" target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="h-4 w-4" />
                      Написать координатору
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <StickyBar />
      <FloatingCallButton />
    </div>
  );
};

export default Pricing;
