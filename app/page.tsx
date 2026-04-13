import PropertyCard from "@/components/PropertyCard";
import Link from "next/link";
import { Award, ShieldCheck, Handshake, Search } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen">
      
      {/* 1. قسم الهيرو الفخم (Minimalist & Functional) */}
      <section className="relative h-screen flex flex-col justify-center items-center text-center px-4">
        {/* خلفية الصورة مع تدرج لوني أغمق لبروز النص */}
        <div className="absolute inset-0 z-0">
<img 
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2070" 
            className="w-full h-full object-cover" 
            alt="Luxury Real Estate"
          />git push -u origin main
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        <div className="relative z-10 max-w-4xl w-full flex flex-col items-center mt-20">
          <span className="text-estate-gold font-bold tracking-[0.2em] uppercase text-sm mb-6 block">
            المعيار الجديد للرفاهية
          </span>
          <h1 className="text-5xl md:text-7xl font-black mb-8 text-white leading-tight">
            استثمر في عقار <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-estate-gold to-white">
              يعكس أسلوب حياتك
            </span>
          </h1>

          {/* شريط بحث احترافي مدمج */}
          <div className="w-full max-w-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-3 rounded-full flex flex-col md:flex-row gap-3 shadow-2xl mt-8">
            <input 
              type="text" 
              placeholder="ابحث عن مدينة، حي، أو مرجع عقاري..." 
              className="flex-1 bg-transparent px-6 py-3 text-white placeholder-gray-300 focus:outline-none"
            />
            <Link 
              href="/search" 
              className="bg-estate-gold text-estate-green px-8 py-3 rounded-full font-bold hover:bg-white transition-colors flex items-center justify-center gap-2"
            >
              <Search size={20} />
              بحث
            </Link>
          </div>
        </div>
      </section>

      {/* 2. قسم "لماذا نحن؟" (أيقونات احترافية وبدون إيموجي) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-estate-green mb-4">لماذا تختار مجموعتنا؟</h2>
            <div className="h-1 w-16 bg-estate-gold mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center group">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-estate-green transition-colors duration-500">
                <Award className="w-10 h-10 text-estate-gold" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold text-estate-green mb-3">عقارات منتقاة بعناية</h3>
              <p className="text-gray-500 leading-relaxed">تخضع جميع عقاراتنا لفحص دقيق لضمان مطابقتها لأعلى معايير الجودة والفخامة.</p>
            </div>
            
            <div className="flex flex-col items-center group">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-estate-green transition-colors duration-500">
                <ShieldCheck className="w-10 h-10 text-estate-gold" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold text-estate-green mb-3">شفافية وأمان قانوني</h3>
              <p className="text-gray-500 leading-relaxed">فريقنا القانوني يضمن لك عملية انتقال ملكية سلسة وخالية من أي تعقيدات.</p>
            </div>
            
            <div className="flex flex-col items-center group">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-estate-green transition-colors duration-500">
                <Handshake className="w-10 h-10 text-estate-gold" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold text-estate-green mb-3">استشارة مدى الحياة</h3>
              <p className="text-gray-500 leading-relaxed">علاقتنا لا تنتهي بتوقيع العقد، نحن هنا لإدارة أملاكك واستشاراتك المستقبلية.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. قسم العقارات المعروضة */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-estate-green mb-3">أحدث الإضافات</h2>
              <p className="text-gray-500 text-lg">اكتشف أحدث العقارات التي انضمت لمحفظتنا الحصرية.</p>
            </div>
            {/* استخدام Link هنا للذهاب لصفحة كل العقارات */}
            <Link 
              href="/properties" 
              className="text-estate-green font-bold border border-estate-green px-6 py-2 rounded-lg hover:bg-estate-green hover:text-white transition-colors"
            >
              عرض جميع العقارات
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <PropertyCard 
              image="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=800"
              price="$1,250,000"
              title="فيلا مودرن بإطلالة بحرية"
              location="جونية، لبنان"
              beds={5} baths={4} sqft={450}
            />
            <PropertyCard 
              image="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800"
              price="$850,000"
              title="شقة فاخرة في قلب المدينة"
              location="بيروت، سوليدير"
              beds={3} baths={3} sqft={280}
            />
            <PropertyCard 
              image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800"
              price="$2,100,000"
              title="قصر كلاسيكي مع مسبح"
              location="ريف دمشق، سوريا"
              beds={7} baths={6} sqft={900}
            />
          </div>
        </div>
      </section>

    </main>
  );
}