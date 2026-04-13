import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-[100] p-4 flex justify-center">
      <div className="w-full max-w-6xl bg-white/5 backdrop-blur-md border border-white/10 px-8 py-3 rounded-2xl flex justify-between items-center shadow-lg">
        <div className="text-2xl font-black text-white tracking-tighter">
          LUXE<span className="text-estate-gold italic">ESTATE</span>
        </div>
        <div className="hidden md:flex gap-8 text-white/80 font-medium">
          <Link href="/" className="hover:text-estate-gold transition">الرئيسية</Link>
          <Link href="#" className="hover:text-estate-gold transition text-estate-gold">العقارات</Link>
          <Link href="#" className="hover:text-estate-gold transition">من نحن</Link>
        </div>
        <button className="bg-white text-estate-green px-5 py-2 rounded-lg font-bold text-sm hover:bg-estate-gold hover:text-white transition">
          تسجيل دخول
        </button>
      </div>
    </nav>
  );
}