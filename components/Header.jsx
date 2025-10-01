import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
      <Link href="/" className="flex items-center gap-3">
        <Image src="/images/logo.png" alt="Mizizi" width={48} height={48} />
        <span className="font-bold">Mizizi</span>
      </Link>

      <nav className="flex items-center gap-6">
        <Link href="/#story">Our Story</Link>
        <Link href="/products">Products</Link>
        <Link href="/where-to-buy">Where to buy</Link>
        <Link href="/contact" className="px-3 py-1 border rounded">Contact</Link>
      </nav>
    </header>
  );
}
