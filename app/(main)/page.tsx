import Link from "next/link"
import Image from "next/image"
import { prisma } from "@/lib/prisma"
import { Hero } from "@/components/home/Hero"
import { PropertyCard } from "@/components/property/PropertyCard"
import { ContactSection } from "@/components/home/ContactSection"
import { Phone, MessageCircle, ArrowRight, Star } from "lucide-react"

export const dynamic = 'force-dynamic'

export default async function Home() {
  let properties: any[] = []

  try {
    const featuredProperties = await prisma.property.findMany({
      where: {
        status: {
          in: ['FOR_SALE', 'FOR_RENT']
        }
      },
      orderBy: {
        createdAt: 'desc'
      },
      take: 6,
      include: {
        images: true,
      }
    })

    // Normalize property data for PropertyCard
    properties = featuredProperties.map(p => ({
      id: p.id,
      title: p.title,
      price: Number(p.price),
      address: p.address,
      bedrooms: p.bedrooms,
      bathrooms: p.bathrooms,
      squareFeet: p.squareFeet || 0,
      image: p.images?.[0]?.url || '/placeholder-house.jpg',
      status: p.status as "FOR_SALE" | "FOR_RENT",
      availability: p.availability,
      airConditioners: p.airConditioners,
      waterHeaters: p.waterHeaters,
      parkingSpots: p.parkingSpots,
      furniture: p.furniture,
      appliances: p.appliances,
      petFriendly: p.petFriendly,
    }))
  } catch (error) {
    console.error("Failed to fetch properties:", error)
    // You could handle this by returning a specific error state or just letting the page render with empty properties
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <Hero />

      {/* Featured Properties Section */}
      <section className="py-16 md:py-24 container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3 tracking-tight">
              อสังหาริมทรัพย์แนะนำ
            </h2>
            <p className="text-slate-600 text-lg">
              บ้านและคอนโดคัดพิเศษ อัปเดตล่าสุด
            </p>
          </div>
          <Link
            href="/properties"
            className="group flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-700 transition-colors"
          >
            ดูทั้งหมด
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <Link key={property.id} href={`/properties/${property.id}`} className="transform hover:-translate-y-1 transition-transform duration-300">
              <PropertyCard property={property} />
            </Link>
          ))}
        </div>
      </section>

      {/* Agent Profile Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="relative w-full max-w-md lg:w-1/2 aspect-[4/5] lg:aspect-square flex-shrink-0">
              <div className="absolute inset-0 bg-indigo-600 rounded-3xl transform rotate-3 opacity-10"></div>
              <div className="absolute inset-0 bg-purple-600 rounded-3xl transform -rotate-3 opacity-10"></div>
              <Image
                src="/lek-profile.jpg"
                alt="Lek Wanida - Real Estate Agent"
                fill
                className="object-cover rounded-3xl shadow-2xl border-4 border-white"
                priority
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce-slow">
                <div className="bg-yellow-100 p-2 rounded-full">
                  <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium">Experience</p>
                  <p className="text-lg font-bold text-slate-800">10+ Years</p>
                </div>
              </div>
            </div>

            <div className="flex-1 text-center lg:text-left">
              <span className="inline-block px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 font-semibold text-sm mb-6 border border-indigo-100">
                Professional Agent
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                เล็ก วนิดา
                <br />
                <span className="text-slate-400 font-medium text-2xl md:text-3xl block mt-2">
                  ตัวแทนที่คุณวางใจ
                </span>
              </h2>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
                "เราเข้าใจดีว่าการหาบ้านไม่ใช่แค่เรื่องของสถานที่ แต่คือการค้นหาความสุขและการเริ่มต้นใหม่ เราพร้อมดูแลคุณด้วยความจริงใจ ในทุกขั้นตอนของการซื้อ-ขาย-เช่า"
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a href="tel:0891234567" className="flex items-center justify-center gap-3 bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
                  <Phone className="w-5 h-5" />
                  089-123-4567
                </a>
                <a href="https://line.me/ti/p/yourid" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 bg-[#06C755] hover:bg-[#05b64d] text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
                  <MessageCircle className="w-5 h-5" />
                  Line ID: lek.realestate
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <ContactSection />
    </main>
  )
}