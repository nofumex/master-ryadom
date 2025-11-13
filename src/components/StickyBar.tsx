import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { MessageCircle, PenTool } from "lucide-react";

const StickyBar = () => {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border/40 bg-background/90 backdrop-blur-xl shadow-[0_-10px_30px_-18px_rgba(0,0,0,0.35)] md:hidden">
      <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-3">
        <Button
          asChild
          variant="outline"
          className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-primary/40 bg-white py-3 text-sm font-semibold text-primary transition hover:border-primary/60 hover:bg-white/95"
        >
          <a href="https://t.me/ryadom_master" target="_blank" rel="noopener noreferrer">
            <MessageCircle className="h-5 w-5" />
            Открыть чат
          </a>
        </Button>
        <Link to="/call-master" className="flex-1">
          <Button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-primary py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/30 hover:shadow-xl">
            <PenTool className="h-5 w-5" />
            Заявка
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default StickyBar;
