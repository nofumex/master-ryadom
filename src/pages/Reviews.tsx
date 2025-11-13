import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Star, Quote, Building2, Users, ThumbsUp, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyBar from "@/components/StickyBar";
import FloatingCallButton from "@/components/FloatingCallButton";

const Reviews = () => {
  const householdTestimonials = [
    {
      name: "Анна Петрова",
      role: "Хозяйка квартиры в ЖК «Ривер Парк»",
      service: "Сантехника и отделка",
      date: "15 января 2024",
      rating: 5,
      text: "Сломался стояк горячей воды, а через день приезжали гости. Ребята приехали за 25 минут, оперативно согласовали смету и привезли материалы. Сделали всё за один вечер, а утром прислали фотоотчёт и гарантию.",
    },
    {
      name: "Дмитрий Соколов",
      role: "Собственник апартаментов",
      service: "Электрика",
      date: "12 января 2024",
      rating: 5,
      text: "Потребовалось обновить электрику под арендаторов: добавить линии, заменить выключатели. Мастер приехал вовремя, работал аккуратно и оставил всё чистым. Цена совпала с предварительной сметой.",
    },
    {
      name: "Елена Васильева",
      role: "Управляющая загородным домом",
      service: "Сборка мебели + сервис",
      date: "08 января 2024",
      rating: 5,
      text: "Собрали кухню, подключили сантехнику и настроили технику. Команда работала два дня, давала отчёты по завершении каждого этапа. Особенно понравилось, что помогли организовать гарантийное обслуживание.",
    },
  ];

  const corporateTestimonials = [
    {
      company: "Tide Office",
      contact: "Ольга Егоровa, HR директор",
      service: "Обслуживание офиса на 120 рабочих мест",
      rating: 5,
      date: "25 декабря 2023",
      text: "Выбрали «Мастер на Час» как подрядчика по техническому обслуживанию офиса. Все заявки обрабатываются в течение часа, заведён единый регламент и канал коммуникации. Бизнес-процессы понятны, документы приходят без задержек.",
    },
    {
      company: "БЦ «Академик»",
      contact: "Игорь Павлов, управляющий",
      service: "Аварийные заявки и плановые работы",
      rating: 5,
      date: "14 декабря 2023",
      text: "За три месяца работы закрыли 96 заявок без нареканий. Радует дисциплина мастеров: форма, пропуска, безопасность. Клиенты БЦ отмечают, что техслужба стала реагировать быстрее.",
    },
  ];

  const ratingStats = [
    { icon: Users, value: "78%", label: "повторных обращений", description: "Клиенты возвращаются в течение года за новыми услугами" },
    { icon: Building2, value: "52", label: "договоров с бизнесом", description: "Управляющие компании, офисные центры, ритейл" },
    { icon: ThumbsUp, value: "4.9 / 5", label: "средняя оценка", description: "По отзывам в Яндекс Картах, 2ГИС и Google" },
  ];

  const reviewPlatforms = [
    { name: "Яндекс Карты", rating: "4.9", reviews: "640+" },
    { name: "2ГИС", rating: "4.8", reviews: "280+" },
    { name: "Profi.ru", rating: "5.0", reviews: "310+" },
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
                доверие клиентов
              </span>
              <h1 className="mt-6 text-3xl font-semibold sm:text-4xl lg:text-5xl">
                Нас рекомендуют и частные клиенты, и управляющие компании
              </h1>
              <p className="mt-4 text-base text-white/85 sm:text-lg">
                Собрали отзывы, которые раскрывают наш подход: скорость, прозрачные сметы, чистота и гарантия результата.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-border/60 bg-background py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="grid gap-6 lg:grid-cols-3">
              {ratingStats.map((item) => (
                <div
                  key={item.label}
                  className="rounded-3xl border border-border/60 bg-card/80 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <p className="mt-5 text-3xl font-semibold text-foreground">{item.value}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.3em] text-primary/70">{item.label}</p>
                  <p className="mt-3 text-sm text-foreground/70">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              {reviewPlatforms.map((platform) => (
                <div
                  key={platform.name}
                  className="flex items-center gap-3 rounded-full border border-border/60 bg-card/80 px-5 py-3 text-sm text-foreground/80"
                >
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-secondary text-secondary" />
                    ))}
                  </div>
                  <span className="font-semibold">{platform.rating}</span>
                  <span className="text-foreground/60">{platform.name}</span>
                  <span className="text-foreground/40">{platform.reviews}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-primary/5 py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary/70">
                  Частные клиенты
                </span>
                <h2 className="mt-4 text-2xl font-semibold sm:text-3xl lg:text-4xl">Истории людей, которые доверяют нам свой дом</h2>
              </div>
              <Badge variant="secondary" className="rounded-full px-4 py-1 text-xs uppercase tracking-[0.3em]">
                рейтинг 4.9/5
              </Badge>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {householdTestimonials.map((review) => (
                <Card
                  key={review.name}
                  className="flex h-full flex-col rounded-3xl border border-border/60 bg-card/80 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <CardHeader className="p-6 pb-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <CardTitle className="text-lg font-semibold text-foreground">{review.name}</CardTitle>
                        <CardDescription className="text-sm text-foreground/60">{review.role}</CardDescription>
                      </div>
                      <div className="flex gap-1">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                        ))}
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between text-xs uppercase tracking-[0.25em] text-foreground/50">
                      <span>{review.service}</span>
                      <span>{review.date}</span>
                    </div>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col px-6 pb-6 text-sm text-foreground/80">
                    <Quote className="mb-3 h-6 w-6 text-primary/30" />
                    <p className="leading-relaxed">{review.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-background py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary/70">
                  B2B кейсы
                </span>
                <h2 className="mt-4 text-2xl font-semibold sm:text-3xl lg:text-4xl">Отзывы управляющих и бизнес-клиентов</h2>
                <p className="mt-3 text-sm text-foreground/70">
                  Работаем по SLA, соблюдаем требования к пропускам, форменной одежде и документообороту.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {corporateTestimonials.map((review) => (
                <Card
                  key={review.company}
                  className="rounded-3xl border border-border/60 bg-card/80 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary/70">{review.company}</p>
                      <p className="text-sm text-foreground/60">{review.contact}</p>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 text-xs uppercase tracking-[0.25em] text-foreground/50">
                    {review.service} • {review.date}
                  </div>
                  <p className="mt-4 text-sm text-foreground/80 leading-relaxed">{review.text}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-primary/10 py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary/70">
                Получить консультацию
              </span>
              <h2 className="text-2xl font-semibold text-foreground sm:text-3xl lg:text-4xl">
                Готовы обсудить ваш проект и подобрать команду
              </h2>
              <p className="text-sm text-foreground/70">
                Расскажите, что нужно сделать, и мы подберём мастера, согласуем смету и закрепим сроки. Первый контакт — бесплатная консультация без обязательств.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  className="flex items-center gap-2 rounded-full bg-gradient-secondary px-7 py-6 text-base font-semibold text-secondary-foreground shadow-lg hover:shadow-xl"
                >
                  <Link to="/call-master">
                    Оставить заявку
                    <MessageCircle className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="flex items-center justify-center gap-2 rounded-full border border-primary/40 bg-white px-7 py-6 text-base font-semibold text-primary transition hover:border-primary/50 hover:bg-white/95"
                >
                  <a href="https://t.me/ryadom_master" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" />
                    Открыть Telegram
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

export default Reviews;
