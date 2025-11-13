import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyBar from "@/components/StickyBar";
import FloatingCallButton from "@/components/FloatingCallButton";
import { Clock3, ShieldCheck, ClipboardList, MessageCircle } from "lucide-react";

const CallMaster = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    problem: "",
    address: "",
    urgent: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.problem) {
      toast({
        title: "Ошибка",
        description: "Пожалуйста, заполните все обязательные поля",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase.functions.invoke("send-telegram", {
        body: formData,
      });

      if (error) throw error;

      toast({
        title: "Заявка отправлена!",
        description: "Мы свяжемся с вами в ближайшее время",
      });

      setFormData({
        name: "",
        phone: "",
        problem: "",
        address: "",
        urgent: false,
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      toast({
        title: "Ошибка отправки",
        description: "Напишите нам в Telegram @ryadom_master — мы ответим в течение нескольких минут.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="relative overflow-hidden pt-16 pb-12 sm:pt-20 sm:pb-18 lg:pt-24 lg:pb-22">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-secondary/80 to-primary/85" />
        <div className="relative container mx-auto px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="text-white">
              <span className="inline-flex rounded-full border border-white/40 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/90 backdrop-blur-sm">
                заявка за 60 секунд
              </span>
              <h1 className="mt-6 text-3xl font-semibold sm:text-4xl lg:text-5xl">
                Мастер приедет уже через 30 минут — оставьте заявку в любое время
              </h1>
              <p className="mt-4 max-w-xl text-base text-white/85 sm:text-lg">
                Координатор свяжется с вами в течение пяти минут, уточнит задачу и закрепит специалиста. Подбор материалов и логистика — на нашей стороне.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  asChild
                  variant="outline"
                  className="flex items-center justify-center gap-2 rounded-full border border-white/70 bg-white px-7 py-6 text-base font-semibold text-primary shadow-lg transition hover:border-white hover:bg-white/95 sm:w-auto"
                >
                  <a href="https://t.me/ryadom_master" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" />
                    Срочная связь в Telegram
                  </a>
                </Button>
                <p className="text-xs uppercase tracking-[0.3em] text-white/70">круглосуточно</p>
              </div>
            </div>
            <div className="rounded-3xl bg-white/10 p-6 text-primary-foreground backdrop-blur-lg">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/20 bg-white/10 p-4 text-center">
                  <Clock3 className="mx-auto h-6 w-6" />
                  <p className="mt-3 text-lg font-semibold">30 минут</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/70">среднее время выезда</p>
                </div>
                <div className="rounded-2xl border border-white/20 bg-white/10 p-4 text-center">
                  <ShieldCheck className="mx-auto h-6 w-6" />
                  <p className="mt-3 text-lg font-semibold">24 мес.</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/70">максимальная гарантия</p>
                </div>
                <div className="rounded-2xl border border-white/20 bg-white/10 p-4 text-center">
                  <ClipboardList className="mx-auto h-6 w-6" />
                  <p className="mt-3 text-lg font-semibold">650+</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/70">заявок ежемесячно</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <Card className="rounded-3xl border border-border/60 bg-card/80 shadow-lg">
              <CardHeader className="px-6 pt-6">
                <CardTitle className="text-2xl font-semibold text-foreground">Оставьте заявку</CardTitle>
                <CardDescription className="text-sm text-foreground/60">
                  Мы позвоним или напишем в течение пяти минут, подтвердим стоимость и договоримся о точном времени выезда мастера.
                </CardDescription>
              </CardHeader>
              <CardContent className="px-6 pb-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Ваше имя *</Label>
                    <Input
                      id="name"
                      placeholder="Ваше имя"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Контакт для связи *</Label>
                    <Input
                      id="phone"
                      placeholder="Укажите удобный контакт"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="problem">Опишите задачу *</Label>
                    <Textarea
                      id="problem"
                      placeholder="Опишите задачу, материалы, сроки"
                      rows={4}
                      value={formData.problem}
                      onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Город и адрес (по желанию)</Label>
                    <Input
                      id="address"
                      placeholder="Город и адрес (по желанию)"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    />
                  </div>

                  <div className="flex items-center space-x-2 rounded-2xl bg-primary/5 p-4">
                    <Checkbox
                      id="urgent"
                      checked={formData.urgent}
                      onCheckedChange={(checked) => setFormData({ ...formData, urgent: checked as boolean })}
                    />
                    <Label htmlFor="urgent" className="cursor-pointer font-semibold text-primary">
                      Срочный вызов (приоритетный выезд)
                    </Label>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full rounded-full bg-gradient-secondary py-6 text-sm font-semibold shadow-lg hover:shadow-xl"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Отправляем заявку..." : "Отправить заявку"}
                  </Button>

                  <p className="text-xs text-foreground/60">
                    Нажимая кнопку, вы соглашаетесь на обработку персональных данных и получение подтверждения по телефону или в мессенджере.
                  </p>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="rounded-3xl border border-border/60 bg-card/80 shadow-sm">
                <CardContent className="flex flex-wrap items-center justify-between gap-4 px-6 py-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary/70">мы на связи</p>
                    <p className="mt-2 text-lg font-semibold text-foreground">
                      Хотите обсудить детали до отправки формы? Напишите координатору.
                    </p>
                  </div>
                  <a
                    href="https://t.me/ryadom_master"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-5 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-primary transition hover:border-primary hover:text-primary/80"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Telegram
                  </a>
                </CardContent>
              </Card>

              <div className="grid gap-4 sm:grid-cols-2">
                <Card className="rounded-3xl border border-border/60 bg-card/80 p-5 text-center shadow-sm">
                  <Clock3 className="mx-auto h-8 w-8 text-primary" />
                  <h3 className="mt-4 text-lg font-semibold text-foreground">Удобный слот</h3>
                  <p className="mt-2 text-sm text-foreground/70">
                    Укажите желаемое время или отметьте свободные окна — подстроимся под ваш график.
                  </p>
                </Card>
                <Card className="rounded-3xl border border-border/60 bg-card/80 p-5 text-center shadow-sm">
                  <ShieldCheck className="mx-auto h-8 w-8 text-primary" />
                  <h3 className="mt-4 text-lg font-semibold text-foreground">Гарантия и чек</h3>
                  <p className="mt-2 text-sm text-foreground/70">
                    После работ отправим чек и гарантийный акт в электронном виде — хранить удобно и безопасно.
                  </p>
                </Card>
              </div>

              <Card className="rounded-3xl border border-border/60 bg-card/80 shadow-sm">
                <CardContent className="space-y-3 px-6 py-6 text-sm text-foreground/70">
                  <p className="font-semibold text-foreground">Как проходит заявка:</p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                      Координатор подтверждает задачу, стоимость и время выезда.
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                      Мастер приезжает в выбранный слот с инструментом и расходниками.
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                      По завершении вы получаете фотоотчёт, чек и гарантию.
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <StickyBar />
      <FloatingCallButton />
    </div>
  );
};

export default CallMaster;
