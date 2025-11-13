import { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

const FloatingCallButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 280);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <Button
      asChild
      size="lg"
      className="hidden md:flex fixed bottom-10 right-8 z-40 h-16 w-16 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground shadow-[0_25px_35px_-15px_rgba(255,136,62,0.55)] transition hover:-translate-y-1 hover:shadow-[0_30px_45px_-18px_rgba(255,136,62,0.65)]"
      aria-label="Открыть чат в Telegram"
    >
      <a href="https://t.me/ryadom_master" target="_blank" rel="noopener noreferrer">
        <MessageCircle className="h-6 w-6" />
      </a>
    </Button>
  );
};

export default FloatingCallButton;
