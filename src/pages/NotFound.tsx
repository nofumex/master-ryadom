import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="flex items-center justify-center px-4 py-24 sm:py-32">
        <div className="max-w-xl text-center">
          <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Ошибка 404
          </span>
          <h1 className="mt-6 text-3xl font-semibold text-foreground sm:text-4xl">
            Страница не найдена или больше не существует
          </h1>
          <p className="mt-4 text-sm text-foreground/70">
            Мы не смогли найти страницу <span className="font-semibold">{location.pathname}</span>. Проверьте адрес или вернитесь на главную страницу — мы поможем вам решить задачу.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild className="rounded-full px-6 py-5 text-sm font-semibold">
              <Link to="/">На главную</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full px-6 py-5 text-sm font-semibold">
              <Link to="/call-master">Оставить заявку</Link>
            </Button>
          </div>
          <p className="mt-6 text-xs text-foreground/60">
            Нужна помощь? Напишите нам на{" "}
            <a href="mailto:hello@ryadom-master.ru" className="text-primary hover:text-primary/80">
              hello@ryadom-master.ru
            </a>{" "}
            или в Telegram{" "}
            <a
              href="https://t.me/ryadom_master"
              className="text-primary hover:text-primary/80"
              target="_blank"
              rel="noopener noreferrer"
            >
              @ryadom_master
            </a>
            .
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;