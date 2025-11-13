import { Link } from "react-router-dom";
import { Mail, Clock3, Sparkles, ArrowRight, MessageCircle, PenTool } from "lucide-react";
import { Button } from "./ui/button";

const Footer = () => {
  return (
    <footer className="mt-20 bg-background">
      <div className="container mx-auto px-4 sm:px-5">
        <div className="relative mb-12 overflow-hidden rounded-[32px] bg-gradient-primary text-primary-foreground shadow-xl">
          <div className="absolute inset-y-0 right-0 hidden w-1/3 bg-primary/20 blur-3xl lg:block" />
          <div className="relative flex flex-col gap-6 px-6 py-10 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.32em]">
                Срочная помощь
              </span>
              <h2 className="text-2xl font-extrabold sm:text-3xl">
                Напишите — мастер подключится в ближайшие 15 минут
              </h2>
              <p className="text-sm text-primary-foreground/85 sm:text-base">
                Ответим в Telegram, уточним задачу и закрепим подходящего специалиста из нашей сети по всей стране.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                variant="secondary"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-primary-foreground px-6 py-4 text-base font-semibold text-primary shadow-lg shadow-black/10 transition hover:bg-primary-foreground/90 sm:w-auto"
              >
                <a href="https://t.me/ryadom_master" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-5 w-5" />
                  Открыть Telegram
                </a>
              </Button>
              <Link to="/call-master" className="w-full sm:w-auto">
                <Button className="flex w-full items-center justify-center gap-2 rounded-full bg-primary-foreground px-6 py-4 text-base font-semibold text-primary shadow-lg shadow-black/15 hover:bg-primary-foreground/90">
                  Вызвать мастера
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="grid gap-10 pb-12 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div className="space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-lg shadow-primary/30">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="text-lg font-extrabold text-foreground">Мастер рядом</p>
                <p className="text-[11px] uppercase tracking-[0.4em] text-foreground/50">ремонт без ожиданий</p>
              </div>
            </Link>
            <p className="max-w-sm text-sm text-foreground/70">
              Работаем по всей России: подключаем проверенных мастеров, контролируем качество и остаёмся на связи до завершения работ.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-[0.32em] text-foreground/60">Контакты</h3>
            <div className="space-y-3 text-sm text-foreground/80">
              <Button
                asChild
                variant="outline"
                className="flex w-full items-center justify-start gap-3 rounded-2xl border border-primary/30 bg-primary/5 px-4 py-3 text-left text-sm font-semibold text-primary transition hover:border-primary/50 hover:bg-primary/10"
              >
                <a href="https://t.me/ryadom_master" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  @ryadom_master
                </a>
              </Button>
              <a
                href="mailto:hello@ryadom-master.ru"
                className="flex items-center gap-3 rounded-2xl bg-muted/60 px-4 py-3 transition hover:text-primary"
              >
                <Mail className="h-4 w-4 text-primary" />
                hello@ryadom-master.ru
              </a>
              <Link
                to="/call-master"
                className="flex items-center gap-3 rounded-2xl bg-muted/60 px-4 py-3 transition hover:text-primary"
              >
                <PenTool className="h-4 w-4 text-primary" />
                Заполнить заявку
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-[0.32em] text-foreground/60">График</h3>
            <div className="rounded-3xl bg-card/90 p-4 text-sm text-foreground/80 shadow-sm">
              <div className="flex items-center gap-2 font-semibold">
                <Clock3 className="h-4 w-4 text-primary" />
                Обрабатываем заявки ежедневно
              </div>
              <p className="mt-2 text-sm text-foreground/70">
                Срочные обращения получают приоритет, остаёмся на связи 24/7 в зависимости от региона.
              </p>
              <p className="mt-3 text-xs uppercase tracking-[0.3em] text-foreground/50">
                Безопасные мастера • Гарантия качества работ
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-border/60 py-6 text-center text-xs text-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Мастер рядом. Все права защищены.</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/privacy" className="hover:text-primary">
              Политика конфиденциальности
            </Link>
            <span>Работаем по всей России</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
