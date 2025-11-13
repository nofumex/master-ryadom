import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Privacy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="mx-auto max-w-3xl space-y-6">
            <div className="text-center">
              <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                Политика конфиденциальности
              </span>
              <h1 className="mt-6 text-3xl font-semibold text-foreground sm:text-4xl">
                Как мы обрабатываем и защищаем ваши данные
              </h1>
              <p className="mt-4 text-sm text-foreground/70">
                Мы используем персональные данные только для связи по заявке и выполнения обязательств по договору. Ниже описаны правила хранения, передачи и удаления данных.
              </p>
            </div>

            <Card className="rounded-3xl border border-border/60 bg-card/80 shadow-sm">
              <CardHeader className="px-6 pt-6">
                <CardTitle className="text-xl font-semibold text-foreground">1. Общие положения</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 px-6 pb-6 text-sm text-foreground/70">
                <p>
                  Настоящая Политика конфиденциальности разработана в соответствии с Федеральным законом РФ № 152-ФЗ «О персональных данных»,
                  Федеральным законом № 149-ФЗ «Об информации, информационных технологиях и о защите информации», а также иными нормативными
                  актами Российской Федерации. Политика действует в отношении всех персональных данных, которые сервис «Мастер рядом» (далее —
                  Сервис) получает от физических и юридических лиц в рамках заключения и исполнения договоров, обработки заявок и предоставления
                  информационных услуг.
                </p>
                <p>
                  Используя сайт, оставляя заявку, отправляя сообщение в мессенджерах либо заключая договор, пользователь подтверждает
                  ознакомление с настоящей Политикой и выражает согласие на обработку персональных данных на указанных условиях.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border border-border/60 bg-card/80 shadow-sm">
              <CardHeader className="px-6 pt-6">
                <CardTitle className="text-xl font-semibold text-foreground">2. Термины и роли</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 px-6 pb-6 text-sm text-foreground/70">
                <ul className="space-y-2">
                  <li>
                    <span className="font-semibold text-foreground">Оператор:</span> команда сервиса «Мастер рядом», осуществляющая обработку
                    персональных данных в целях организации бытовых работ.
                  </li>
                  <li>
                    <span className="font-semibold text-foreground">Персональные данные:</span> любая информация, относящаяся к прямо или косвенно
                    определяемому физическому лицу (Ф.И.О., контакты, адрес, информация о заказе и т.д.).
                  </li>
                  <li>
                    <span className="font-semibold text-foreground">Обработка данных:</span> любое действие с персональными данными, включая сбор,
                    запись, систематизацию, хранение, уточнение, передачу, обезличивание и удаление.
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border border-border/60 bg-card/80 shadow-sm">
              <CardHeader className="px-6 pt-6">
                <CardTitle className="text-xl font-semibold text-foreground">3. Состав обрабатываемых данных</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 px-6 pb-6 text-sm text-foreground/70">
                <p>Мы можем обрабатывать следующие категории данных:</p>
                <ul className="space-y-2">
                  <li>— контактная информация: имя, телефон, адрес электронной почты, логин в мессенджере;</li>
                  <li>— сведения о месте проведения работ: город, адрес, особенности объекта (по желанию клиента);</li>
                  <li>— описания задач, комментарии, вложения и фото, переданные через формы, мессенджеры или электронную почту;</li>
                  <li>— реквизиты юридических лиц и индивидуальных предпринимателей для оформления договоров и первичных документов;</li>
                  <li>— техническая информация: данные cookie, IP-адрес, характеристики браузера и устройства, лог-файлы запросов.</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border border-border/60 bg-card/80 shadow-sm">
              <CardHeader className="px-6 pt-6">
                <CardTitle className="text-xl font-semibold text-foreground">4. Цели и правовые основания обработки</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 px-6 pb-6 text-sm text-foreground/70">
                <p>Мы обрабатываем персональные данные на следующих основаниях:</p>
                <ul className="space-y-2">
                  <li>— заключение и исполнение договоров бытового подряда, оказания услуг, поставки или агентских соглашений;</li>
                  <li>— выполнение требований законодательства РФ (бухгалтерский и налоговый учёт, предоставление отчётности);</li>
                  <li>— законные интересы оператора: обеспечение качества сервиса, аналитика обращений, защита прав и интересов;</li>
                  <li>— согласие субъекта персональных данных на обработку, передачу и хранение предоставленных сведений.</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border border-border/60 bg-card/80 shadow-sm">
              <CardHeader className="px-6 pt-6">
                <CardTitle className="text-xl font-semibold text-foreground">5. Использование cookie и аналитики</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 px-6 pb-6 text-sm text-foreground/70">
                <ul className="space-y-2">
                  <li>— На сайте используются cookie-файлы, web-storage и пиксели для сохранения настроек, авторизации и аналитики.</li>
                  <li>— Cookie не содержат персональных данных, но могут связываться с профилем обращения в CRM.</li>
                  <li>— Мы применяем внутренние аналитические инструменты и сервисы статистики, соответствующие требованиям законодательства РФ.</li>
                  <li>
                    — Пользователь может запретить или ограничить работу cookie в настройках браузера. В этом случае часть функций сайта может работать
                    некорректно, однако заявка по телефону, мессенджеру или почте всё равно будет доступна.
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border border-border/60 bg-card/80 shadow-sm">
              <CardHeader className="px-6 pt-6">
                <CardTitle className="text-xl font-semibold text-foreground">6. Условия передачи и хранения данных</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 px-6 pb-6 text-sm text-foreground/70">
                <ul className="space-y-2">
                  <li>— Персональные данные хранятся на серверах, расположенных на территории Российской Федерации.</li>
                  <li>— Доступ предоставляется только сотрудникам, ответственным за сопровождение заявок, бухгалтерию и службу поддержки.</li>
                  <li>— Передача третьим лицам возможна лишь при наличии вашего согласия, либо когда это требуется законом.</li>
                  <li>— Срок хранения — до 5 лет после завершения оказания услуг или до момента отзыва согласия, если иное не предписывает закон.</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border border-border/60 bg-card/80 shadow-sm">
              <CardHeader className="px-6 pt-6">
                <CardTitle className="text-xl font-semibold text-foreground">7. Права субъекта персональных данных</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 px-6 pb-6 text-sm text-foreground/70">
                <p>Вы вправе:</p>
                <ul className="space-y-2">
                  <li>— получать сведения об обработке персональных данных и копии любых записей;</li>
                  <li>— требовать уточнения, блокирования или удаления недостоверных либо устаревших данных;</li>
                  <li>— отозвать согласие на обработку персональных данных — мы прекратим обработку и удалим данные, если иное не требуется законом;</li>
                  <li>— обжаловать наши действия в Роскомнадзоре или в судебном порядке.</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border border-border/60 bg-card/80 shadow-sm">
              <CardHeader className="px-6 pt-6">
                <CardTitle className="text-xl font-semibold text-foreground">8. Алгоритм подачи запросов</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 px-6 pb-6 text-sm text-foreground/70">
                <p>
                  Все запросы по персональным данным и cookie направляйте на{" "}
                  <a href="mailto:privacy@ryadom-master.ru" className="font-semibold text-primary hover:text-primary/80">
                    privacy@ryadom-master.ru
                  </a>{" "}
                  или в Telegram{" "}
                  <a
                    href="https://t.me/ryadom_master"
                    className="font-semibold text-primary hover:text-primary/80"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    @ryadom_master
                  </a>
                  . Мы ответим в течение 3 рабочих дней и при необходимости запросим дополнительные сведения для идентификации.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border border-border/60 bg-card/80 shadow-sm">
              <CardHeader className="px-6 pt-6">
                <CardTitle className="text-xl font-semibold text-foreground">9. Обновления политики</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 px-6 pb-6 text-sm text-foreground/70">
                <p>
                  Политика может обновляться при изменении требований законодательства или сервисов, влияющих на обработку данных. Актуальная версия
                  всегда доступна на этой странице. Продолжая пользоваться сайтом после обновления, вы подтверждаете согласие с новой редакцией.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Privacy;
