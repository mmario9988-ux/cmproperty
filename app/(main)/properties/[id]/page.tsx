import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { MapPin, Bed, Bath, LayoutTemplate, Phone, MessageCircle, Share2, Heart, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { prisma } from "@/lib/prisma"
import { PropertyGallery } from "@/components/property/PropertyGallery"

export default async function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const property = await prisma.property.findUnique({
        where: { id },
        include: { images: true }
    })

    if (!property) {
        return notFound()
    }

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("th-TH", {
            style: "currency",
            currency: "THB",
            maximumFractionDigits: 0,
        }).format(price)
    }

    // Fallback images if none exist
    // Extract and filter valid image URLs
    const validImages = property.images
        .map((img: { url: string }) => img.url)
        .filter((url: string) => url && url.trim().length > 0)

    // Use valid images or fallback if none exist
    const images = validImages.length > 0
        ? validImages
        : [
            "https://images.unsplash.com/photo-1600596542815-e32c8cc22bc9?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop"
        ]

    return (
        <div className="min-h-screen bg-gray-50 pt-20 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Back Button */}
                <div className="mb-6">
                    <Link href="/" className="inline-flex items-center text-slate-500 hover:text-slate-900 transition-colors font-medium">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back to Search
                    </Link>
                </div>

                {/* Header Section (Title & Address) */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-indigo-100 text-indigo-700">
                                {property.status.replace("_", " ")}
                            </span>
                            <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-slate-100 text-slate-600">
                                {property.type}
                            </span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 leading-tight">
                            {property.title}
                        </h1>
                        <div className="flex items-center text-gray-500 text-lg">
                            <MapPin className="h-5 w-5 mr-2 text-indigo-500 flex-shrink-0" />
                            <span>{property.address}</span>
                        </div>
                    </div>
                    <div className="text-right hidden md:block">
                        <div className="flex gap-3">
                            <Button variant="ghost" size="icon" className="w-10 h-10 rounded-full bg-white border border-gray-200 text-gray-700 shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors">
                                <Heart className="h-5 w-5" />
                            </Button>
                            <Button variant="ghost" size="icon" className="w-10 h-10 rounded-full bg-white border border-gray-200 text-gray-700 shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors">
                                <Share2 className="h-5 w-5" />
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Interactive Gallery (Client Component) */}
                <PropertyGallery images={images} title={property.title} />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                    {/* Left Content (Info) */}
                    <div className="lg:col-span-8 space-y-8">

                        {/* Feature Stats */}
                        <div className="grid grid-cols-3 gap-4">
                            <div className="bg-white p-6 rounded-xl border border-slate-100 flex flex-col items-center justify-center text-center hover:shadow-md transition-shadow">
                                <Bed className="h-6 w-6 text-slate-400 mb-3" />
                                <span className="text-2xl font-bold text-gray-900">{property.bedrooms}</span>
                                <span className="text-sm text-gray-500 font-medium">Bedrooms</span>
                            </div>
                            <div className="bg-white p-6 rounded-xl border border-slate-100 flex flex-col items-center justify-center text-center hover:shadow-md transition-shadow">
                                <Bath className="h-6 w-6 text-slate-400 mb-3" />
                                <span className="text-2xl font-bold text-gray-900">{property.bathrooms}</span>
                                <span className="text-sm text-gray-500 font-medium">Bathrooms</span>
                            </div>
                            <div className="bg-white p-6 rounded-xl border border-slate-100 flex flex-col items-center justify-center text-center hover:shadow-md transition-shadow">
                                <LayoutTemplate className="h-6 w-6 text-slate-400 mb-3" />
                                <span className="text-2xl font-bold text-gray-900">{property.squareFeet || "-"}</span>
                                <span className="text-sm text-gray-500 font-medium">Sq.M.</span>
                            </div>
                        </div>

                        {/* Amenities Grid */}
                        <div className="bg-white rounded-2xl p-8 border border-slate-100">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6 font-kanit"> สิ่งอำนวยความสะดวก</h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                <div className="flex items-center gap-3 text-gray-700">
                                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 0 1-9 9 9 9 0 0 1-9-9 9 9 0 0 1 9-9 9 9 0 0 1 9 9Z" /><path d="M12 2v20" /></svg>
                                    </div>
                                    <span>Air Con: {property.airConditioners}</span>
                                </div>
                                <div className="flex items-center gap-3 text-gray-700">
                                    <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 20v-6h6v6" /><path d="M8 20v-6a4 4 0 0 1 4-4h0a4 4 0 0 1 4 4v6" /><path d="M12 9V5" /><path d="M9 5h6" /></svg>
                                    </div>
                                    <span>Water Heater: {property.waterHeaters}</span>
                                </div>
                                <div className="flex items-center gap-3 text-gray-700">
                                    <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="12" x="3" y="6" rx="2" /><path d="M18 18v2" /><path d="M6 18v2" /><line x1="3" x2="21" y1="14" y2="14" /></svg>
                                    </div>
                                    <span>Parking: {property.parkingSpots}</span>
                                </div>
                                <div className="flex items-center gap-3 text-gray-700">
                                    <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 9 5 21" /><path d="M5 9l14 12" /><path d="M3 21h18M3 9h18" /></svg>
                                    </div>
                                    <span className="capitalize">Furniture: {property.furniture}</span>
                                </div>
                                <div className="flex items-center gap-3 text-gray-700">
                                    <div className="p-2 bg-yellow-50 text-yellow-600 rounded-lg">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M7 7h.01" /><path d="M17 7h.01" /><path d="M7 17h.01" /><path d="M17 17h.01" /></svg>
                                    </div>
                                    <span className="capitalize">Appliances: {property.appliances}</span>
                                </div>
                                <div className="flex items-center gap-3 text-gray-700">
                                    <div className="p-2 bg-pink-50 text-pink-600 rounded-lg">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 5.172C10 3.782 8.423 2.679 6.5 3c-2.823.47-4.113 6.006-2.172 8.707 1.941 2.7 3.23.235 6.672.463 3.443.228 3.73 3 6.672 2.701C19.577 14.63 21 11 20 8s-2.5-3-4-3-1.8 2-3 2c-1.2 0-2-3-3-5.172Z" /></svg>
                                    </div>
                                    <span className="capitalize">Pet Friendly: {property.petFriendly}</span>
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="bg-white rounded-2xl p-8 border border-slate-100">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6 font-kanit">Property Details</h2>
                            <div className="prose prose-slate max-w-none text-gray-700 leading-relaxed text-lg">
                                <p className="whitespace-pre-line">{property.description}</p>
                            </div>
                        </div>

                        {/* Additional Info / Amenities Placeholder */}
                        {/* <div className="bg-white rounded-2xl p-8 border border-slate-100">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">Location</h2>
                            <div className="h-64 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400">
                                Map Placeholder
                            </div>
                        </div> */}
                    </div>

                    {/* Right Sidebar (Sticky) */}
                    <div className="lg:col-span-4">
                        <div className="sticky top-24 space-y-6">
                            <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 overflow-hidden relative">
                                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-indigo-50 to-transparent rounded-bl-full -mr-4 -mt-4" />

                                <div className="mb-8 relative">
                                    <p className="text-slate-500 text-sm font-medium mb-1 uppercase tracking-wider">Selling Price</p>
                                    <div className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                        {formatPrice(Number(property.price))}
                                    </div>
                                </div>

                                <div className="space-y-4 relative">
                                    <a href="tel:0932744601" className="w-full block">
                                        <Button className="w-full h-14 text-lg font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-500/30 transition-all hover:scale-[1.02]">
                                            <Phone className="h-5 w-5 mr-3" />
                                            Call Agent (093-274-4601)
                                        </Button>
                                    </a>
                                    <a href="https://line.me/ti/p/~@378pooou" target="_blank" rel="noopener noreferrer" className="w-full block">
                                        <Button variant="outline" className="w-full h-14 text-lg font-semibold border-2 border-green-500 text-green-600 hover:bg-green-50 hover:border-green-600 rounded-xl transition-all">
                                            <MessageCircle className="h-5 w-5 mr-3" />
                                            Line Chat
                                        </Button>
                                    </a>
                                </div>

                                {/* Agent Profile */}
                                <div className="mt-8 pt-6 border-t border-slate-100 flex items-center gap-4">
                                    <div className="h-14 w-14 rounded-full bg-slate-100 flex-shrink-0 relative overflow-hidden ring-2 ring-white shadow-sm">
                                        {/* Agent Avatar */}
                                        <Image
                                            src="/admin-profile.jpg"
                                            alt="Admin Agent"
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900 text-lg">Admin</p>
                                        <p className="text-sm text-slate-500">Professional Agent</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
