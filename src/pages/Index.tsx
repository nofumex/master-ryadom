import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  BadgeCheck,
  Bath,
  Bolt,
  CheckCircle2,
  Clock3,
  Droplets,
  Hammer,
  Heart,
  Home,
  ShieldCheck,
  Sparkles,
  Stars,
  Truck,
  Waves,
  MessageCircle,
  Wallet,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyBar from "@/components/StickyBar";
import FloatingCallButton from "@/components/FloatingCallButton";
import heroImage from "@/assets/work4.jpg";

const Index = () => {
  const quickFacts = [
    { icon: Clock3, title: "Приедем за 30–60 минут", description: "Свободные мастера на дежурстве по городам России." },
    { icon: Wallet, title: "Честная цена до выезда", description: "Скажем стоимость по фото и закрепим в чеке." },
    { icon: ShieldCheck, title: "Гарантия до 12 месяцев", description: "Если что-то пойдёт не так — приедем и исправим бесплатно." },
  ];

  const serviceShortcuts = [
    { icon: Droplets, label: "Сантехника", note: "протечки, замена смесителя" },
    { icon: Bolt, label: "Электрика", note: "розетки, щиток, свет" },
    { icon: Hammer, label: "Мебель", note: "сборка, починка, фурнитура" },
    { icon: Bath, label: "Ванная", note: "кабина, стиралка, герметик" },
    { icon: Home, label: "Мелкий ремонт", note: "полки, двери, ручки" },
    { icon: Waves, label: "Бытовая техника", note: "подключение, диагностика" },
  ];

  const steps = [
    {
      title: "Напишите или позвоните",
      text: "Отправьте фото, расскажите проблему — зафиксируем цену и время.",
    },
    {
      title: "Мастер уже в пути",
      text: "Привезём инструмент и расходники, если нужно — закупим по пути.",
    },
    {
      title: "Работа и гарантия",
      text: "Уберём за собой, выдадим чек и гарантийный талон. Оплата удобным способом.",
    },
  ];

  const testimonials = [
    {
      quote: "Потоп в ванной, ребёнок дома. Позвонила — мастер приехал через 45 минут, всё перекрыл и заменил шланг. Цена как обещали.",
      name: "Мария, Химки",
    },
    {
      quote: "Сломалась розетка на кухне ночью. Боялась пожара. Приехали в тот же вечер, заменили проводку и всё проверили.",
      name: "Сергей, Балашиха",
    },
  ];

  const guarantees = [
    { icon: CheckCircle2, title: "Фиксируем смету в договоре" },
    { icon: Truck, title: "Свои инструменты и расходники" },
    { icon: BadgeCheck, title: "Мастера с опытом от 5 лет" },
    { icon: Sparkles, title: "Убираем рабочее место после ремонта" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="bg-gradient-hero">
        <section className="pt-16 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-18">
          <div className="container mx-auto px-4 sm:px-5">
            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.36em] text-primary">
                  Срочный мастер
                </div>
                <h1 className="text-3xl font-extrabold leading-tight text-foreground sm:text-4xl lg:text-[2.8rem]">
                  Сломалось дома? <span className="text-primary">Приезжаем уже сегодня</span>
                </h1>
                <p className="text-base text-foreground/75 sm:text-lg">
                  Меняем смеситель, чиним проводку, собираем мебель и решаем бытовые мелочи без долгих ожиданий и скрытых платежей.
                </p>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                  <Button
                    asChild
                    className="w-full rounded-full bg-gradient-primary px-7 py-6 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition hover:shadow-xl sm:w-auto"
                  >
                    <Link to="/call-master">Вызвать мастера</Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-white/70 bg-white px-7 py-6 text-base font-semibold text-primary shadow-lg transition hover:border-white hover:bg-white/95 sm:w-auto"
                  >
                    <a href="https://t.me/ryadom_master" target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="h-5 w-5" />
                      Открыть Telegram
                    </a>
                  </Button>
                </div>

                <div className="rounded-3xl bg-card/80 p-4 shadow-md sm:p-5">
                  <div className="flex items-center gap-3 text-sm font-semibold text-primary">
                    <Heart className="h-5 w-5" />
                    9 клиентов из 10 рекомендуют нас соседям
                  </div>
                  <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    {quickFacts.map((fact) => (
                      <div key={fact.title} className="flex flex-col gap-2 rounded-2xl bg-muted/60 p-4">
                        <fact.icon className="h-5 w-5 text-primary" />
                        <p className="text-sm font-semibold text-foreground">{fact.title}</p>
                        <p className="text-xs text-foreground/70">{fact.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative hidden overflow-hidden rounded-[28px] border border-primary/15 bg-card shadow-xl shadow-primary/10 lg:block">
                <img
                  src={heroImage}
                  alt="Мастер устанавливает кухонный модуль"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-background/90 p-4 shadow-lg">
                  <div className="flex items-center gap-3 text-sm text-foreground/70">
                    <Stars className="h-5 w-5 text-primary" />
                    Приезжаем в чистой форме и сменной обуви, чтобы не испачкать квартиру
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-16">
          <div className="container mx-auto px-4 sm:px-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Чем можем помочь прямо сейчас</h2>
                <p className="text-sm text-foreground/70 sm:text-base">
                  Выберите задачу — оператор уточнит детали и отправит мастера.
                </p>
              </div>
              <Link
                to="/services"
                className="text-sm font-semibold text-primary underline-offset-4 hover:underline sm:text-base"
              >
                Смотреть все услуги
              </Link>
            </div>

            <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
              {serviceShortcuts.map((service) => (
                <div
                  key={service.label}
                  className="min-w-[180px] flex-1 rounded-3xl border border-primary/15 bg-card/90 p-4 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <service.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{service.label}</p>
                      <p className="text-xs text-foreground/60">{service.note}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-16">
          <div className="container mx-auto px-4 sm:px-5">
            <div className="rounded-[32px] bg-card/95 p-5 shadow-xl sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-primary">
                    Как это работает
                  </span>
                  <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
                    Решаем проблему без хлопот с вашей стороны
                  </h2>
                  <p className="text-sm text-foreground/70 sm:text-base">
                    Нам достаточно короткого описания и пары фото, чтобы подобрать мастера и сказать стоимость.
                  </p>
                </div>

                <div className="flex items-center gap-3 rounded-3xl bg-muted/70 px-4 py-3 text-sm font-semibold text-primary">
                  <Clock3 className="h-5 w-5" />
                  Среднее время приезда — 47 минут
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {steps.map((step, index) => (
                  <div key={step.title} className="rounded-3xl border border-primary/10 bg-muted/60 p-4 sm:p-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-primary text-primary-foreground font-bold">
                        {index + 1}
                      </div>
                      <p className="text-sm font-semibold text-foreground">{step.title}</p>
                    </div>
                    <p className="mt-3 text-sm text-foreground/70">{step.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="pb-16">
          <div className="container mx-auto px-4 sm:px-5">
            <div className="rounded-[32px] bg-secondary/10 p-5 shadow-lg sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-secondary/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-secondary">
                    Гарантии
                  </span>
                  <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
                    Вы доверяете дом — мы отвечаем за результат
                  </h2>
                  <p className="text-sm text-foreground/70 sm:text-base">
                    Каждый мастер проходит отбор, работает официально и сообщает вам о стоимости до начала ремонта.
                  </p>
                </div>
                <div className="flex items-center gap-3 rounded-3xl bg-card px-4 py-3 text-sm font-semibold text-secondary">
                  <ShieldCheck className="h-5 w-5" />
                  Работаем легально, выдаём чек и гарантию
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {guarantees.map((item) => (
                  <div key={item.title} className="flex items-center gap-3 rounded-2xl bg-card/90 px-4 py-4 shadow-sm">
                    <item.icon className="h-5 w-5 text-secondary" />
                    <p className="text-sm font-semibold text-foreground">{item.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="pb-20">
          <div className="container mx-auto px-4 sm:px-5">
            <div className="rounded-[32px] bg-primary text-primary-foreground shadow-xl">
              <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.32em]">
                    Отзывы
                  </span>
                  <h2 className="text-2xl font-extrabold sm:text-3xl">
                    Люди обращаются к нам повторно, потому что всё честно и вовремя
                  </h2>
                  <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
                    <Heart className="h-5 w-5" />
                    Средняя оценка в мессенджерах — 4.9 из 5
                  </div>
                </div>

                <div className="grid gap-4">
                  {testimonials.map((item) => (
                    <div key={item.name} className="rounded-3xl bg-primary-foreground/10 p-5 text-sm leading-relaxed shadow-lg shadow-black/10">
                      <p>{item.quote}</p>
                      <p className="mt-4 text-xs uppercase tracking-[0.32em] text-primary-foreground/70">{item.name}</p>
                    </div>
                  ))}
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

export default Index;
