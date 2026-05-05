import Link from "next/link";

export default function Navbar({ locale }: { locale: string }) {
  return (
    <header className="border-b">
      <nav className="max-w-6xl mx-auto px-4 py-3 flex gap-6">
        <Link href={`/${locale}`}>Home</Link>
        <Link href={`/${locale}/servicePage`}>Services</Link>
      </nav>
    </header>
  );
}
