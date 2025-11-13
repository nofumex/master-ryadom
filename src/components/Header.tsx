import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { Menu, X, MessageCircle, Clock3, HeartHandshake, Send } from "lucide-react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { to: "/", label: "Главная" },
    { to: "/services", label: "Услуги" },
    { to: "/pricing", label: "Цены" },
    { to: "/reviews", label: "Отзывы" },
    { to: "/contacts", label: "Контакты" },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-border/50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-lg shadow-sm" : "bg-background/80 backdrop-blur-md"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-5">
        <div className="flex items-center justify-between gap-3 py-3 sm:py-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-md">
              <HeartHandshake className="h-5 w-5" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-lg font-extrabold text-foreground sm:text-xl">Мастер рядом</span>
              <span className="text-[10px] font-medium uppercase tracking-[0.36em] text-foreground/60 sm:text-xs">
                ремонт за 30 минут
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="https://t.me/ryadom_master"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-2 text-sm font-semibold text-primary transition hover:bg-primary/15"
            >
              <MessageCircle className="h-4 w-4" />
              @ryadom_master
            </a>
            <Link to="/call-master" className="hidden md:block">
              <Button className="rounded-full bg-primary px-5 py-5 text-sm font-semibold text-primary-foreground shadow-md hover:bg-primary/90">
                Срочно вызвать
              </Button>
            </Link>
            <button
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-border/80 bg-card/80 text-foreground/80 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/30 lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Открыть меню"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div className="hidden lg:flex items-center justify-between pb-4 text-sm text-foreground/70">
          <nav className="flex items-center gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`rounded-full px-4 py-2 font-medium transition ${
                  location.pathname === link.to ? "bg-primary text-primary-foreground shadow-sm" : "hover:bg-primary/10"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-foreground/50">
            <Clock3 className="h-4 w-4 text-primary" />
            Срочно 24/7 • Работаем по всей России
          </div>
        </div>

        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
            isMobileMenuOpen ? "max-h-[560px] pb-4" : "max-h-0"
          }`}
        >
          <nav className="flex flex-col gap-3 rounded-3xl bg-card/95 p-3 shadow-lg ring-1 ring-border/70">
            <Button
              asChild
              variant="outline"
              className="flex items-center justify-center gap-2 rounded-2xl border border-primary/50 bg-white px-4 py-3 text-sm font-semibold text-primary transition hover:border-primary/60 hover:bg-white/95"
            >
              <a href="https://t.me/ryadom_master" target="_blank" rel="noopener noreferrer">
                <Send className="h-4 w-4" />
                Написать в Telegram
              </a>
            </Button>
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`rounded-2xl px-4 py-3 text-base font-semibold transition ${
                  location.pathname === link.to
                    ? "bg-primary text-primary-foreground shadow"
                    : "bg-muted text-foreground/85 hover:bg-primary/10 hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
