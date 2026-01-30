"use client"

import Link from "next/link"
import { Edit, Trash2, Eye } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface Property {
    id: string
    title: string
    price: number
    status: string
    availability: string
    type: string
    createdAt: Date
    images: { url: string }[]
}

interface PropertyTableProps {
    properties: Property[]
}

export function PropertyTable({ properties }: PropertyTableProps) {
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("th-TH", {
            style: "currency",
            currency: "THB",
            maximumFractionDigits: 0,
        }).format(price)
    }

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this property?")) return

        try {
            const res = await fetch(`/api/properties/${id}`, { method: 'DELETE' })
            if (res.ok) {
                window.location.reload()
            } else {
                alert("Failed to delete property")
            }
        } catch (error) {
            console.error("Error deleting property:", error)
        }
    }

    return (
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                        <tr>
                            <th className="px-6 py-4">Image</th>
                            <th className="px-6 py-4">Title</th>
                            <th className="px-6 py-4">Price</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Availability</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {properties.map((property) => (
                            <tr key={property.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="w-16 h-12 bg-slate-100 rounded-md overflow-hidden relative">
                                        {property.images[0] && (
                                            <img
                                                src={property.images[0].url}
                                                alt={property.title}
                                                className="w-full h-full object-cover"
                                            />
                                        )}
                                    </div>
                                </td>
                                <td className="px-6 py-4 font-medium text-slate-900 max-w-xs truncate" title={property.title}>
                                    {property.title}
                                    <div className="text-xs text-slate-500 font-normal">{property.type}</div>
                                </td>
                                <td className="px-6 py-4 text-indigo-600 font-medium">
                                    {formatPrice(property.price)}
                                </td>
                                <td className="px-6 py-4">
                                    <Badge variant={property.status === 'FOR_SALE' ? 'default' : 'secondary'}>
                                        {property.status === 'FOR_SALE' ? 'Sale' : 'Rent'}
                                    </Badge>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
                                        ${property.availability === 'available' ? 'bg-green-100 text-green-800' :
                                            property.availability === 'sold' ? 'bg-red-100 text-red-800' :
                                                property.availability === 'rented' ? 'bg-indigo-100 text-indigo-800' :
                                                    'bg-yellow-100 text-yellow-800'}`}>
                                        {property.availability}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <Link href={`/properties/${property.id}`} target="_blank" className="p-2 text-slate-400 hover:text-indigo-600 rounded-full hover:bg-slate-100 transition-colors">
                                            <Eye className="w-4 h-4" />
                                        </Link>
                                        <Link href={`/admin/properties/edit/${property.id}`} className="p-2 text-slate-400 hover:text-indigo-600 rounded-full hover:bg-slate-100 transition-colors">
                                            <Edit className="w-4 h-4" />
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(property.id)}
                                            className="p-2 text-slate-400 hover:text-red-600 rounded-full hover:bg-slate-100 transition-colors"
                                            aria-label="Delete property"
                                            title="Delete property"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {properties.length === 0 && (
                <div className="text-center py-12 text-slate-500">
                    No properties found. Add your first property!
                </div>
            )}
        </div>
    )
}
