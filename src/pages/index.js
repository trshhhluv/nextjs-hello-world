import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Розгортання Next.js на Render</h1>
      <p>Виконав: П'яниш Я.В., група ІТУ-23-2</p>
      <Link href="/about">About</Link>
    </div>
  );
}
