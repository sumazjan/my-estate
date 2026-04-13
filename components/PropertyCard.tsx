import { MapPin, Bed, Bath, Maximize } from 'lucide-react'; // تأكدي من تثبيت lucide-react

interface PropertyProps {
  image: string;
  price: string;
  title: string;
  location: string;
  beds: number;
  baths: number;
  sqft: number;
}

export default function PropertyCard({ image, price, title, location, beds, baths, sqft }: PropertyProps) {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:-translate-y-2">
      {/* الصورة مع تأثير الزجاج للسعر */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md border border-white/30 px-4 py-1 rounded-full text-white font-bold">
          {price}
        </div>
      </div>

      {/* تفاصيل العقار */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-estate-green mb-2">{title}</h3>
        <div className="flex items-center text-gray-500 text-sm mb-4">
          <MapPin size={16} className="text-estate-gold ml-1" />
          {location}
        </div>

        {/* أيقونات المساحة والغرف */}
        <div className="flex justify-between border-t border-gray-50 pt-4">
          <div className="flex items-center gap-1 text-gray-600">
            <Bed size={18} className="text-estate-green" />
            <span className="text-sm">{beds} غرف</span>
          </div>
          <div className="flex items-center gap-1 text-gray-600">
            <Bath size={18} className="text-estate-green" />
            <span className="text-sm">{baths} حمام</span>
          </div>
          <div className="flex items-center gap-1 text-gray-600">
            <Maximize size={18} className="text-estate-green" />
            <span className="text-sm">{sqft} م²</span>
          </div>
        </div>

        <button className="w-full mt-6 bg-transparent border border-estate-green text-estate-green hover:bg-estate-green hover:text-white font-bold py-3 rounded-xl transition-colors duration-300">
          عرض التفاصيل
        </button>
      </div>
    </div>
  );
}