import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Mail, Clock3, MessageCircle, ShieldCheck, Globe, FileText, PenTool } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyBar from "@/components/StickyBar";
import FloatingCallButton from "@/components/FloatingCallButton";

const Contacts = () => {
  const contactChannels = [
    {
      icon: MessageCircle,
      label: "Telegram",
      value: "@ryadom_master",
      note: "Среднее время ответа — до 5 минут",
      href: "https://t.me/ryadom_master",
    },
    {
      icon: Mail,
      label: "Электронная почта",
      value: "hello@ryadom-master.ru",
      note: "Ответим на запрос в течение одного часа",
      href: "mailto:hello@ryadom-master.ru",
    },
    {
      icon: PenTool,
      label: "Онлайн-заявка",
      value: "Заполнить форму",
      note: "Укажите детали задачи и приложите файлы",
      href: "/call-master",
    },
  ];

  const departments = [
    {
      title: "Частные клиенты",
      manager: "Команда координаторов заявок",
      telegram: "@ryadom_master",
      email: "hello@ryadom-master.ru",
      description: "Расчёт стоимости, подбор мастера, сопровождение работ и гарантийная поддержка.",
    },
    {
      title: "Корпоративные клиенты и партнёры",
      manager: "B2B команда и проектные менеджеры",
      telegram: "@ryadom_master",
      email: "partners@ryadom-master.ru",
      description: "Договоры, SLA, обслуживание офисов, складов и управляющих компаний.",
    },
  ];

  const documents = [
    {
      icon: ShieldCheck,
      title: "Гарантийные обязательства",
      text: "Все мастера проходят проверку и работают по регламентам. Предоставляем гарантию на выполненные работы и материалы.",
    },
    {
      icon: FileText,
      title: "Документы для договора",
      text: "Подготовим пакет документов, счета и закрывающие формы под ваш запрос. Реквизиты предоставим после согласования.",
    },
    {
      icon: Globe,
      title: "Зона обслуживания",
      text: "Работаем по всей России: от крупных городов до малых населённых пунктов. Подбираем мастеров в вашем регионе.",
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
                всегда на связи
              </span>
              <h1 className="mt-6 text-3xl font-semibold sm:text-4xl lg:text-5xl">
                Один контакт — все бытовые и технические задачи под контролем
              </h1>
              <p className="mt-4 text-base text-white/85 sm:text-lg">
                Наши координаторы отвечают быстро и берут на себя организацию мастеров, материалов и отчетности. Свяжитесь с нами удобным способом.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-border/60 bg-background py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="grid gap-6 lg:grid-cols-3">
              {contactChannels.map((channel) => (
                <Card
                  key={channel.label}
                  className="rounded-3xl border border-border/60 bg-card/80 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <channel.icon className="h-6 w-6" />
                  </div>
                  <CardHeader className="px-0 pt-5 pb-3">
                    <CardTitle className="text-lg font-semibold text-foreground">{channel.label}</CardTitle>
                    <CardDescription className="text-sm text-foreground/60">{channel.note}</CardDescription>
                  </CardHeader>
                  <CardContent className="px-0 pb-0">
                    {channel.href.startsWith("http") ? (
                      <a
                        href={channel.href}
                        className="text-lg font-semibold text-primary transition hover:text-primary/80"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {channel.value}
                      </a>
                    ) : (
                      <Link
                        to={channel.href}
                        className="text-lg font-semibold text-primary transition hover:text-primary/80"
                      >
                        {channel.value}
                      </Link>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-primary/5 py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary/70">
                  Отделы и координаторы
                </span>
                <h2 className="mt-4 text-2xl font-semibold sm:text-3xl lg:text-4xl">Назначим ответственного за вашу задачу</h2>
                <p className="mt-3 text-sm text-foreground/70">
                  В зависимости от типа заявки мы передаём её профильной команде. Все контакты и график работ фиксируются в CRM и доступны вам по запросу.
                </p>
              </div>
              <Badge variant="secondary" className="w-max rounded-full px-4 py-1 text-xs uppercase tracking-[0.3em]">
                персональный менеджер
              </Badge>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {departments.map((dept) => (
                <Card
                  key={dept.title}
                  className="rounded-3xl border border-border/60 bg-card/80 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <CardHeader className="px-0 pt-0 pb-4">
                    <CardTitle className="text-xl font-semibold text-foreground">{dept.title}</CardTitle>
                    <CardDescription className="text-sm text-foreground/60">{dept.manager}</CardDescription>
                  </CardHeader>
                  <CardContent className="px-0 space-y-3 text-sm text-foreground/80">
                    <div className="flex items-center gap-2">
                      <MessageCircle className="h-4 w-4 text-primary" />
                      <a
                        href="https://t.me/ryadom_master"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-primary hover:text-primary/80"
                      >
                        {dept.telegram}
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-primary" />
                      <a href={`mailto:${dept.email}`} className="font-semibold text-primary hover:text-primary/80">
                        {dept.email}
                      </a>
                    </div>
                    <p className="pt-2 text-foreground/70">{dept.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-background py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="rounded-3xl border border-border/60 bg-card/80 shadow-sm">
                <CardHeader className="px-6 pt-6">
                  <CardTitle className="text-xl font-semibold text-foreground">Сеть мастеров по всей России</CardTitle>
                  <CardDescription className="text-sm text-foreground/60">
                    Координаторы подбирают специалистов в вашем городе и сопровождают заявку до завершения работ.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 px-6 pb-6 text-sm text-foreground/70">
                  <div className="rounded-3xl bg-primary/5 p-4">
                    <p>Работаем с выездными бригадами и проверенными партнёрами в регионах. Возьмём на себя логистику и контроль качества.</p>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                      <span>Официально оформляем работы и предоставляем гарантию на установленные материалы.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                      <span>Подбираем мастеров не только в крупных городах, но и в небольших населённых пунктах.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                      <span>Прозрачные отчёты: фото, статус задач и финальные документы в едином канале связи.</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="rounded-3xl border border-border/60 bg-card/80 shadow-sm">
                <CardHeader className="px-6 pt-6">
                  <CardTitle className="text-xl font-semibold text-foreground">Документы и реквизиты</CardTitle>
                  <CardDescription className="text-sm text-foreground/60">
                    Работаем официально, предоставляем закрывающие документы в день выполнения работ.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 px-6 pb-6">
                  {documents.map((doc) => (
                    <div key={doc.title} className="rounded-3xl bg-primary/5 p-4">
                      <doc.icon className="mb-2 h-5 w-5 text-primary" />
                      <p className="font-semibold text-foreground">{doc.title}</p>
                      <p className="mt-2 text-sm text-foreground/70">{doc.text}</p>
                    </div>
                  ))}
                  <Link to="/call-master">
                    <Button variant="outline" className="w-full rounded-full py-5 text-sm font-semibold">
                      Запросить коммерческое предложение
                    </Button>
                  </Link>
                </CardContent>
              </Card>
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

export default Contacts;
