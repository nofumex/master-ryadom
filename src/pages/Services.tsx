import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Wrench,
  Zap,
  Hammer,
  Lock,
  PaintBucket,
  Lightbulb,
  CheckCircle2,
  ShieldCheck,
  ClipboardCheck,
  Truck,
  MessageCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyBar from "@/components/StickyBar";
import FloatingCallButton from "@/components/FloatingCallButton";
import plumbingImg from "@/assets/service-plumbing.jpg";
import electricImg from "@/assets/service-electric.jpg";
import furnitureImg from "@/assets/service-furniture.jpg";
import heroBg from "@/assets/hero-bg.jpg";

const Services = () => {
  const primaryServices = [
    {
      icon: Wrench,
      title: "Сантехнические работы",
      image: plumbingImg,
      description: "Обслуживание квартир, частных домов, коммерческих объектов",
      items: [
        "Аварийное устранение протечек, замена труб и стояков",
        "Монтаж сантехнических приборов: ванны, раковины, душевые",
        "Водоподготовка, фильтрация, тёплые полы",
        "Плановое обслуживание инженерных систем",
      ],
      sla: "Срочный выезд в вашем городе — от 30 минут",
    },
    {
      icon: Zap,
      title: "Электромонтажные работы",
      image: electricImg,
      description: "Сертифицированные электрики с доступом по электробезопасности",
      items: [
        "Замена и установка розеток, выключателей, УЗО",
        "Сборка и модернизация электрощитов, оптимизация нагрузки",
        "Монтаж освещения, умный дом, прокладка кабельных трасс",
        "Аудит, измерения, оформление технических отчётов",
      ],
      sla: "24/7 диспетчеризация, аварийный выезд по SLA",
    },
    {
      icon: Hammer,
      title: "Сборка и монтаж мебели",
      image: furnitureImg,
      description: "Бригады узкого профиля под жильё и офис",
      items: [
        "Сборка кухонь, шкафов-купе, нестандартных решений",
        "Монтаж офисных перегородок, рабочих мест, ресепшн",
        "Инсталляция корпусной мебели, навеска модулей",
        "Кастомизация, регулировка, обслуживание",
      ],
      sla: "Выезд с 08:00 до 22:00, без выходных",
    },
  ];

  const additionalServices = [
    {
      icon: Lock,
      title: "Замки и двери",
      points: [
        "Врезка, замена, ремонт замков всех типов",
        "Аварийное вскрытие без повреждений",
        "Установка доводчиков, фурнитуры, петель",
      ],
    },
    {
      icon: PaintBucket,
      title: "Отделочные работы",
      points: [
        "Косметический ремонт комнат и офисов",
        "Покраска, оклейка обоев, декоративные панели",
        "Укладка напольных покрытий, монтаж плинтусов",
      ],
    },
    {
      icon: Lightbulb,
      title: "Мелкий ремонт",
      points: [
        "Монтаж и настройка бытовой техники",
        "Навеска телевизоров, полок, зеркал",
        "Регулировка окон, дверей, фурнитуры",
      ],
    },
  ];

  const guarantees = [
    {
      icon: ShieldCheck,
      title: "Гарантия до 24 месяцев",
      description: "Закреплена в договоре, действует на работу и установленные материалы.",
    },
    {
      icon: ClipboardCheck,
      title: "Фиксированные сметы",
      description: "Озвучиваем стоимость до начала работ. Электронный чек и акт выполненных работ.",
    },
    {
      icon: Truck,
      title: "Логистика и материалы",
      description: "Мастера приезжают с инструментом и расходниками. Закупаем материалы по доверенности.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        <section className="relative overflow-hidden pt-16 pb-12 sm:pt-20 sm:pb-18 lg:pt-24 lg:pb-22">
          <div className="absolute inset-0">
            <img
              src={heroBg}
              alt="Команда мастеров"
              className="h-full w-full object-cover object-center opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/85 via-secondary/70 to-primary/80 mix-blend-multiply" />
            <div className="absolute inset-0 bg-black/35" />
          </div>
          <div className="relative container mx-auto px-4 sm:px-6">
            <div className="max-w-3xl text-white">
              <span className="inline-flex rounded-full border border-white/40 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/90 backdrop-blur-sm">
                полный цикл бытового сервиса
              </span>
              <h1 className="mt-6 text-3xl font-semibold sm:text-4xl lg:text-5xl">
                Профессиональные мастера под любые задачи
              </h1>
              <p className="mt-4 text-base text-white/85 sm:text-lg">
                От аварийных вызовов до планового обслуживания объектов. Выделяем профильных специалистов,
                контролируем сроки и качество.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  asChild
                  className="w-full rounded-full bg-white px-7 py-6 text-base font-semibold text-primary shadow-lg hover:bg-white/90 sm:w-auto"
                >
                  <Link to="/call-master">Получить консультацию</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-white/60 bg-white px-7 py-6 text-base font-semibold text-primary shadow-lg transition hover:border-white hover:bg-white/95 sm:w-auto"
                >
                  <a href="https://t.me/ryadom_master" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" />
                    Написать в Telegram
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-border/60 bg-background py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-3xl">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary/70">
                Основные направления
              </span>
              <h2 className="mt-4 text-2xl font-semibold sm:text-3xl lg:text-4xl">
                Экспертные команды под ключевые инженерные системы
              </h2>
              <p className="mt-4 text-sm text-foreground/70">
                Каждый мастер проходит аттестацию и ежегодное подтверждение квалификации. Мы заранее планируем состав
                бригады, инструменты и расходные материалы под вашу задачу.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {primaryServices.map((service) => (
                <Card
                  key={service.title}
                  className="flex h-full flex-col overflow-hidden rounded-3xl border border-border/60 bg-card/80 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <CardHeader className="p-6 pb-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                          <service.icon className="h-6 w-6" />
                        </div>
                        <CardTitle className="text-lg font-semibold">{service.title}</CardTitle>
                      </div>
                      <span className="text-xs uppercase tracking-[0.2em] text-primary/60">SLA</span>
                    </div>
                    <CardDescription className="mt-4 text-sm text-foreground/70">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  {service.image && (
                    <div className="h-44 overflow-hidden px-6">
                      <img src={service.image} alt={service.title} className="h-full w-full rounded-3xl object-cover" />
                    </div>
                  )}
                  <CardContent className="flex flex-1 flex-col gap-4 p-6 pt-4">
                    <ul className="space-y-3 text-sm text-foreground/80">
                      {service.items.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto rounded-2xl bg-primary/5 px-4 py-3 text-xs uppercase tracking-[0.2em] text-primary">
                      {service.sla}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-primary/5 py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary/70">
                  Дополнительные услуги
                </span>
                <h2 className="mt-4 text-2xl font-semibold sm:text-3xl lg:text-4xl">Закроем любой бытовой запрос</h2>
                <p className="mt-3 text-sm text-foreground/70">
                  Объедините несколько задач в одну заявку — сформируем комплексное предложение и назначим удобное
                  время.
                </p>
              </div>
              <Link to="/pricing" className="text-sm font-semibold text-primary hover:text-primary/80">
                Актуальный прайс-лист
              </Link>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {additionalServices.map((service) => (
                <div
                  key={service.title}
                  className="rounded-3xl border border-border/60 bg-card/80 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">{service.title}</h3>
                  <ul className="mt-4 space-y-3 text-sm text-foreground/70">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-background py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary/70">Стандарты качества</span>
              <h2 className="mt-4 text-2xl font-semibold sm:text-3xl lg:text-4xl">Мы берём ответственность за результат</h2>
              <p className="mt-4 text-sm text-foreground/70">
                Прозрачные условия сотрудничества и единые стандарты обслуживания для всех клиентов — от частных лиц до
                управляющих компаний.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {guarantees.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-border/60 bg-card/80 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-3 text-sm text-foreground/70">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 flex flex-col items-center gap-4 rounded-3xl bg-primary/10 px-6 py-8 text-center sm:px-10 sm:py-10">
              <p className="text-sm uppercase tracking-[0.3em] text-primary/70">Начните сотрудничество</p>
              <h3 className="text-xl font-semibold text-foreground sm:text-2xl">
                Свяжитесь с координатором и получите план работ с бюджетом за 10 минут
              </h3>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  className="rounded-full bg-gradient-secondary px-7 py-6 text-base font-semibold text-secondary-foreground shadow-lg hover:shadow-xl"
                >
                  <Link to="/call-master">Оставить заявку</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="flex items-center justify-center gap-2 rounded-full border border-primary/40 bg-white px-7 py-6 text-base font-semibold text-primary transition hover:border-primary/50 hover:bg-white/95"
                >
                  <a href="https://t.me/ryadom_master" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" />
                    Написать в Telegram
                  </a>
                </Button>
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

export default Services;
