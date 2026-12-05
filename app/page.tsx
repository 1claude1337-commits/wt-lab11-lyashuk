import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Web-технологии</h1>
      <p>Обзорная работа по Next.js — предметная область «Кибертурнир».</p>
      <p>Разработка современных веб-приложений с использованием React и Next.js.</p>
      <nav>
        <ul>
          <li>
            <Link href="/about">О приложении</Link>
          </li>
          <li>
            <Link href="/tournaments">Турниры</Link>
          </li>
          <li><Link href="/contacts">Контакты</Link></li>
        </ul>
      </nav>
    </main>
  );
}