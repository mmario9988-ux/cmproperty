import Image from "next/image"
import Link from "next/link"
import { Bed, Bath, LayoutTemplate, MapPin, Car, PawPrint, Snowflake, ShowerHead, Sofa, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

export interface PropertyProps {
    id: string
    title: string
    price: number
    address: string
    bedrooms: number
    bathrooms: number
    squareFeet: number
    image: string
    status: "FOR_SALE" | "FOR_RENT"
    availability?: string
    // Amenities
    airConditioners?: number
    waterHeaters?: number
    parkingSpots?: number
    furniture?: string
    appliances?: string
    petFriendly?: string
}

export function PropertyCard({ property }: { property: PropertyProps }) {
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("th-TH", {
            style: "currency",
            currency: "THB",
            maximumFractionDigits: 0,
        }).format(price)
    }

    return (
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 group cursor-pointer h-full flex flex-col">
            <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                    src={property.image}
                    alt={property.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 flex flex-col gap-2 items-start">
                    <div className="bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-semibold rounded-full uppercase tracking-wider text-slate-900 shadow-sm">
                        {property.status.replace("_", " ")}
                    </div>
                    {/* Amenities Badges */}
                    {property.petFriendly === "yes" && (
                        <div className="bg-pink-100/90 backdrop-blur-sm px-2 py-1 text-[10px] font-bold rounded-lg text-pink-600 shadow-sm flex items-center gap-1 border border-pink-200">
                            Pet Friendly
                        </div>
                    )}
                    {property.furniture === "full" && (
                        <div className="bg-purple-100/90 backdrop-blur-sm px-2 py-1 text-[10px] font-bold rounded-lg text-purple-600 shadow-sm flex items-center gap-1 border border-purple-200">
                            Furnished
                        </div>
                    )}
                </div>

                {/* Overlay gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Status Badge (Availability) */}
                <div className="absolute bottom-2 right-2 transform translate-y-0 text-sm font-medium">
                    {property.availability === 'available' && (
                        <span className="inline-flex items-center justify-center px-4 py-1 rounded-md bg-green-500 text-white shadow-sm min-w-[30px] font-semibold tracking-wide">
                            ว่าง
                        </span>
                    )}
                    {property.availability === 'reserved' && (
                        <span className="inline-flex items-center justify-center px-4 py-1 rounded-md bg-orange-500 text-white shadow-sm min-w-[30px] font-semibold tracking-wide">
                            ติดจอง
                        </span>
                    )}
                    {property.availability === 'sold' && (
                        <span className="inline-flex items-center justify-center px-4 py-1 rounded-md bg-red-600 text-white shadow-sm min-w-[30px] font-semibold tracking-wide">
                            ขายแล้ว
                        </span>
                    )}
                    {property.availability === 'rented' && (
                        <span className="inline-flex items-center justify-center px-4 py-1 rounded-md bg-red-600 text-white shadow-sm min-w-[30px] font-semibold tracking-wide">
                            เช่าแล้ว
                        </span>
                    )}
                    {!property.availability && (
                        <span className="inline-flex items-center justify-center px-4 py-1 rounded-md bg-green-500 text-white shadow-sm min-w-[30px] font-semibold tracking-wide">
                            ว่าง
                        </span>
                    )}
                </div>
            </div>

            <div className="p-5 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-indigo-600">{formatPrice(property.price)}</h3>
                </div>

                <h4 className="font-semibold text-slate-700 mb-1 line-clamp-1">{property.title}</h4>

                <div className="flex items-center text-slate-500 text-sm mb-4">
                    <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
                    <span className="truncate">{property.address}</span>
                </div>

                {/* Footer with Comprehensive Amenities */}
                <div className="mt-auto flex flex-wrap gap-y-3 gap-x-4 border-t border-slate-100 pt-4">
                    <div className="flex items-center gap-1.5 text-slate-600" title="Bedrooms">
                        <Bed className="h-4 w-4 text-indigo-500" />
                        <span className="text-sm font-medium">{property.bedrooms} <span className="hidden xl:inline text-xs font-normal text-slate-400">Bed</span></span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-600" title="Bathrooms">
                        <Bath className="h-4 w-4 text-indigo-500" />
                        <span className="text-sm font-medium">{property.bathrooms} <span className="hidden xl:inline text-xs font-normal text-slate-400">Bath</span></span>
                    </div>
                    {property.squareFeet > 0 && (
                        <div className="flex items-center gap-1.5 text-slate-600" title="Area">
                            <LayoutTemplate className="h-4 w-4 text-indigo-500" />
                            <span className="text-sm font-medium">{property.squareFeet} <span className="hidden xl:inline text-xs font-normal text-slate-400">sqm</span></span>
                        </div>
                    )}

                    {/* Air Conditioner */}
                    {property.airConditioners !== undefined && property.airConditioners > 0 && (
                        <div className="flex items-center gap-1.5 text-slate-600" title="Air Conditioner">
                            <Snowflake className="h-4 w-4 text-blue-400" />
                            <span className="text-sm font-medium">{property.airConditioners}</span>
                        </div>
                    )}

                    {/* Water Heater */}
                    {property.waterHeaters !== undefined && property.waterHeaters > 0 && (
                        <div className="flex items-center gap-1.5 text-slate-600" title="Water Heater">
                            <ShowerHead className="h-4 w-4 text-orange-400" />
                            <span className="text-sm font-medium">{property.waterHeaters}</span>
                        </div>
                    )}

                    {/* Parking Spots */}
                    {property.parkingSpots !== undefined && property.parkingSpots > 0 && (
                        <div className="flex items-center gap-1.5 text-slate-600" title="Parking">
                            <Car className="h-4 w-4 text-indigo-500" />
                            <span className="text-sm font-medium">{property.parkingSpots}</span>
                        </div>
                    )}

                    {/* Furniture */}
                    {(property.furniture === 'full' || property.furniture === 'partial') && (
                        <div className="flex items-center gap-1.5 text-slate-600" title={`Furniture: ${property.furniture}`}>
                            <Sofa className="h-4 w-4 text-purple-500" />
                        </div>
                    )}

                    {/* Appliances */}
                    {(property.appliances === 'full' || property.appliances === 'partial') && (
                        <div className="flex items-center gap-1.5 text-slate-600" title={`Appliances: ${property.appliances}`}>
                            <Zap className="h-4 w-4 text-yellow-500" />
                        </div>
                    )}

                    {/* Pet Friendly Icon in Footer */}
                    {(property.petFriendly === 'yes' || property.petFriendly === 'negotiable') && (
                        <div className="flex items-center gap-1.5 text-slate-600" title="Pet Friendly">
                            <PawPrint className="h-4 w-4 text-green-500" />
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
