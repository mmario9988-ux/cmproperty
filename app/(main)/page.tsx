import { PropertyCard, PropertyProps } from "@/components/property/PropertyCard"
import { Button } from "@/components/ui/button"
import { Hero } from "@/components/home/Hero"
import { ArrowRight, Sparkles } from "lucide-react"
import { prisma } from "@/lib/prisma"
import Link from "next/link"

export default async function HomePage() {
    const properties = await prisma.property.findMany({
        take: 6,
        orderBy: { createdAt: 'desc' },
        include: { images: true }
    })

    const mappedProperties: PropertyProps[] = properties.map((p: any) => ({
        id: p.id,
        title: p.title,
        price: Number(p.price),
        address: p.address,
        bedrooms: p.bedrooms,
        bathrooms: p.bathrooms,
        squareFeet: p.squareFeet || 0,
        status: p.status as "FOR_SALE" | "FOR_RENT",
        availability: p.availability,
        image: p.images[0]?.url || "https://images.unsplash.com/photo-1600596542815-e32c8cc22bc9?q=80&w=1000&auto=format&fit=crop",
        parkingSpots: p.parkingSpots,
        furniture: p.furniture,
        petFriendly: p.petFriendly,
        airConditioners: p.airConditioners,
        waterHeaters: p.waterHeaters,
        appliances: p.appliances,
    }))

    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Hero />

            {/* Featured Properties Section */}
            <section className="py-24 bg-gradient-to-b from-white to-slate-50">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                        <div>

                            <h2 className="text-4xl font-bold text-slate-900 mb-4">บ้านและคอนโดน่าสนใจ</h2>
                            <p className="text-slate-500 max-w-lg text-lg font-light">
                                คัดสรรอสังหาริมทรัพย์คุณภาพเยี่ยม ทำเลทอง พร้อมให้คุณเป็นเจ้าของ
                            </p>
                        </div>
                        <Link href="/properties">
                            <Button className="hidden md:flex gap-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-semibold shadow-lg shadow-indigo-500/30 px-8 py-3 rounded-full hover:scale-105 transition-all duration-300 border-0">
                                ดูทั้งหมด <ArrowRight className="h-4 w-4" />
                            </Button>
                        </Link>
                    </div>

                    {mappedProperties.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {mappedProperties.map((property) => (
                                <Link href={`/properties/${property.id}`} key={property.id} className="block group">
                                    <PropertyCard property={property} />
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-slate-50 rounded-2xl border border-slate-100">
                            <p className="text-slate-500 text-lg">ยังไม่มีรายการอสังหาริมทรัพย์ในขณะนี้</p>
                            <p className="text-slate-400 text-sm mt-2">โปรดเข้ามาตรวจสอบใหม่ภายหลัง</p>
                        </div>
                    )}

                    <div className="mt-16 text-center md:hidden">
                        <Link href="/properties">
                            <Button className="w-full gap-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-semibold shadow-lg shadow-indigo-500/30 px-8 py-3 rounded-full hover:scale-105 transition-all duration-300 border-0">
                                ดูทั้งหมด <ArrowRight className="h-4 w-4" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}
