import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import Image from 'next/image';

// ข้อมูลจำลอง 6 หลัง (ให้หน้าเว็บดูเต็มสวย)
const mockProperties = [
    {
        id: 1,
        title: "บ้านเดี่ยว ใกล้แยกรวมโชค",
        price: 15000,
        location: "รวมโชค, เชียงใหม่",
        image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b91d?auto=format&fit=crop&w=800&q=80",
        bedrooms: 3,
        bathrooms: 2,
    },
    {
        id: 2,
        title: "ทาวน์โฮม สไตล์มินิมอล",
        price: 12000,
        location: "สันทราย, เชียงใหม่",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
        bedrooms: 2,
        bathrooms: 2,
    },
    {
        id: 3,
        title: "บ้านเช่า หางดง วิวดอย",
        price: 18000,
        location: "หางดง, เชียงใหม่",
        image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80",
        bedrooms: 4,
        bathrooms: 3,
    },
    {
        id: 4,
        title: "บ้านเดี่ยว โซนแม่ริม",
        price: 25000,
        location: "แม่ริม, เชียงใหม่",
        image: "https://images.unsplash.com/photo-1600596542815-e32cb5313d5b?auto=format&fit=crop&w=800&q=80",
        bedrooms: 3,
        bathrooms: 3,
    },
    {
        id: 5,
        title: "บ้านพักตากอากาศ สารภี",
        price: 14000,
        location: "สารภี, เชียงใหม่",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
        bedrooms: 2,
        bathrooms: 1,
    },
    {
        id: 6,
        title: "ทาวน์โฮมใหม่ ดอยสะเก็ด",
        price: 9500,
        location: "ดอยสะเก็ด, เชียงใหม่",
        image: "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=800&q=80",
        bedrooms: 2,
        bathrooms: 2,
    }
];

export default function Home() {
    const properties = mockProperties;

    return (
        <div className="flex flex-col min-h-screen font-sans">
            {/* Hero Section */}
            <section className="relative h-[600px] flex items-center justify-center text-white">
                <div className="absolute inset-0 bg-black/50 z-10" />
                <div
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1920&q=80")' }}
                />

                <div className="relative z-20 container mx-auto px-4 text-center">
                    <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
                        หาบ้านเช่าเชียงใหม่ <br />
                        <span className="text-yellow-400">คัดสรรทำเลดี ราคาคุ้มค่า</span>
                    </h1>
                    <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto">
                        เรามีบ้านให้เลือกมากมาย ครบทุกความต้องการ พร้อมเข้าอยู่ได้ทันที
                    </p>
                    <div className="flex gap-4 justify-center">
                        <Link
                            href="/#properties"
                            className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-4 px-8 rounded-full transition-all transform hover:scale-105 flex items-center gap-2"
                        >
                            ดูบ้านว่างทั้งหมด <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Properties */}
            <section id="properties" className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">บ้านแนะนำล่าสุด</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {properties.map((property) => (
                            <div key={property.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group">
                                <div className="relative h-64 overflow-hidden">
                                    <Image
                                        src={property.image}
                                        alt={property.title}
                                        fill
                                        className="object-cover transition-transform group-hover:scale-110"
                                    />
                                    <div className="absolute top-4 right-4 bg-yellow-400 text-black font-bold px-4 py-2 rounded-lg z-10">
                                        ฿{property.price.toLocaleString()}/เดือน
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center gap-2 text-gray-500 mb-2">
                                        <MapPin className="w-4 h-4" />
                                        <span>{property.location}</span>
                                    </div>
                                    <h3 className="text-xl font-bold mb-4 text-gray-800">{property.title}</h3>
                                    <div className="flex justify-between items-center border-t pt-4 text-gray-600">
                                        <div className="flex gap-4">
                                            <span>🛏️ {property.bedrooms} นอน</span>
                                            <span>🚿 {property.bathrooms} น้ำ</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
