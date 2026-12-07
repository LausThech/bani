import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#f7f6f2] text-[#28291f]">
      <header className="border-b border-[#e8e5dc] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            БАНИ<span className="text-[#a47745]">.</span>
            <span className="block text-xs font-normal tracking-[0.3em] text-gray-500">
              В ПЕНЗЕ
            </span>
          </Link>
          <Link href="/" className="text-sm text-gray-600 transition hover:text-[#a47745]">
            ← На главную
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-3xl px-6 py-12">
        <h1 className="text-3xl font-semibold mb-8">Пользовательское соглашение</h1>

        <p className="text-sm text-gray-500 mb-4">
          Дата вступления в силу: {new Date().toLocaleDateString("ru-RU")}
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-2">1. Общие положения</h2>
        <p className="mb-4 leading-7 text-gray-600">
          Настоящее пользовательское соглашение регулирует порядок использования
          сайта «Бани в Пензе» (далее — Сайт). Используя Сайт, вы соглашаетесь
          с условиями настоящего соглашения.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-2">2. Предмет соглашения</h2>
        <p className="mb-4 leading-7 text-gray-600">
          Сайт предоставляет информацию о мобильных банях, возможность оставить
          заявку на покупку и получить консультацию. Цены и характеристики,
          указанные на сайте, носят информационный характер и не являются
          публичной офертой.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-2">3. Ответственность сторон</h2>
        <p className="mb-4 leading-7 text-gray-600">
          Администрация Сайта не несёт ответственности за прямой или косвенный
                        ущерб, связанный с использованием информации с сайта.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-2">4. Изменения соглашения</h2>
        <p className="mb-4 leading-7 text-gray-600">
          Мы оставляем за собой право вносить изменения в настоящее соглашение.
          Актуальная версия всегда доступна на этой странице.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-2">5. Контакты</h2>
        <p className="mb-4 leading-7 text-gray-600">
          По вопросам использования сайта вы можете связаться с нами по телефону
          <a href="tel:+70000000000" className="text-[#a47745] hover:underline">
            +7 000 000-00-00
          </a>.
        </p>
      </section>
    </main>
  );
}