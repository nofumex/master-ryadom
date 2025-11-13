import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Cookie } from "lucide-react";

const STORAGE_KEY = "ryadom_master_cookie_consent";

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored !== "accepted") {
        const timer = window.setTimeout(() => setIsVisible(true), 600);
        return () => window.clearTimeout(timer);
      }
    } catch (error) {
      console.warn("Cookie consent localStorage unavailable", error);
      setIsVisible(true);
    }
    return undefined;
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "accepted");
    } catch (error) {
      console.warn("Cookie consent localStorage unavailable", error);
    }
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-x-4 bottom-4 z-[70] rounded-2xl border border-border/60 bg-card/95 px-4 py-2 shadow-xl backdrop-blur-lg sm:left-1/2 sm:w-[min(680px,92%)] sm:-translate-x-1/2">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-foreground/80 sm:text-sm">
        <div className="flex items-center gap-2 text-foreground">
          <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-primary/10 text-primary sm:h-8 sm:w-8">
            <Cookie className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </div>
          <span className="font-semibold">Мы используем cookie</span>
        </div>
        <span className="flex-1 min-w-[200px]">
          Cookie помогают улучшить сервис и аналитику. Продолжая пользоваться сайтом, вы соглашаетесь с{" "}
          <Link to="/privacy" className="text-primary underline underline-offset-4 hover:text-primary/80">
            Политикой конфиденциальности
          </Link>
          .
        </span>
        <Button
          onClick={handleAccept}
          className="ml-auto shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold sm:px-5 sm:py-2 sm:text-sm"
        >
          Принять
        </Button>
      </div>
    </div>
  );
};

export default CookieBanner;

