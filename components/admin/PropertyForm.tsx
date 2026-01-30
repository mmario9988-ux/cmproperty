"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { useRouter } from "next/navigation"
import { Loader2, Save, X, Plus, Trash } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

interface PropertyFormData {
    title: string
    description: string
    price: number
    address: string
    city: string
    bedrooms: number
    bathrooms: number
    squareFeet: number
    status: string
    availability: string
    type: string
    // Amenities
    airConditioners: number
    waterHeaters: number
    parkingSpots: number
    furniture: string
    appliances: string
    petFriendly: string
    // Images
    imageUrls: string[]
}

interface PropertyFormProps {
    initialData?: any
    isEditing?: boolean
}

export function PropertyForm({ initialData, isEditing = false }: PropertyFormProps) {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)
    const [imageUrls, setImageUrls] = useState<string[]>(initialData?.images?.map((img: any) => img.url) || [""])

    const { register, handleSubmit, formState: { errors } } = useForm<PropertyFormData>({
        defaultValues: initialData || {
            title: "",
            description: "",
            price: 0,
            address: "",
            city: "Chiang Mai",
            bedrooms: 1,
            bathrooms: 1,
            squareFeet: 30,
            status: "FOR_RENT",
            availability: "available",
            type: "Condo",
            airConditioners: 1,
            waterHeaters: 1,
            parkingSpots: 0,
            furniture: "fully",
            appliances: "standard",
            petFriendly: "no"
        }
    })

    const handleAddImage = () => {
        setImageUrls([...imageUrls, ""])
    }

    const handleRemoveImage = (index: number) => {
        const newUrls = [...imageUrls]
        newUrls.splice(index, 1)
        setImageUrls(newUrls)
    }

    const handleImageChange = (index: number, value: string) => {
        const newUrls = [...imageUrls]
        newUrls[index] = value
        setImageUrls(newUrls)
    }

    const onSubmit = async (data: PropertyFormData) => {
        setIsLoading(true)
        try {
            const formData = {
                ...data,
                price: Number(data.price),
                bedrooms: Number(data.bedrooms),
                bathrooms: Number(data.bathrooms),
                squareFeet: Number(data.squareFeet),
                airConditioners: Number(data.airConditioners),
                waterHeaters: Number(data.waterHeaters),
                parkingSpots: Number(data.parkingSpots),
                images: imageUrls.filter(url => url.trim() !== "").map(url => ({ url }))
            }

            const url = isEditing ? `/api/properties/${initialData.id}` : "/api/properties"
            const method = isEditing ? "PUT" : "POST"

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            })

            if (res.ok) {
                router.push("/admin/properties")
                router.refresh()
            } else {
                alert("Something went wrong")
            }
        } catch (error) {
            console.error(error)
            alert("Error saving property")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 max-w-4xl">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-6">
                <h3 className="text-lg font-semibold text-slate-900 border-b pb-2">Basic Information</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Property Title</label>
                        <Input {...register("title", { required: true })} placeholder="e.g. Luxury Condo near Nimman" />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Price (THB)</label>
                        <Input type="number" {...register("price", { required: true })} />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Type</label>
                        <select {...register("type")} className="w-full h-10 rounded-md border border-slate-200 px-3 py-2 text-sm">
                            <option value="Condo">Condo</option>
                            <option value="House">House</option>
                            <option value="Townhome">Townhome</option>
                            <option value="Land">Land</option>
                            <option value="Commercial">Commercial</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Status</label>
                        <select {...register("status")} className="w-full h-10 rounded-md border border-slate-200 px-3 py-2 text-sm">
                            <option value="FOR_RENT">For Rent</option>
                            <option value="FOR_SALE">For Sale</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Availability</label>
                        <select {...register("availability")} className="w-full h-10 rounded-md border border-slate-200 px-3 py-2 text-sm">
                            <option value="available">Available</option>
                            <option value="rented">Rented</option>
                            <option value="sold">Sold</option>
                            <option value="reserved">Reserved</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">City</label>
                        <Input {...register("city")} />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium">Address</label>
                    <Input {...register("address")} placeholder="Full address" />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium">Description</label>
                    <Textarea {...register("description")} className="h-32" />
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-6">
                <h3 className="text-lg font-semibold text-slate-900 border-b pb-2">Property Details</h3>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Bedrooms</label>
                        <Input type="number" {...register("bedrooms")} />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Bathrooms</label>
                        <Input type="number" {...register("bathrooms")} />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Size (sqm)</label>
                        <Input type="number" {...register("squareFeet")} />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Parking Spots</label>
                        <Input type="number" {...register("parkingSpots")} />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Furniture</label>
                        <select {...register("furniture")} className="w-full h-10 rounded-md border border-slate-200 px-3 py-2 text-sm">
                            <option value="none">None</option>
                            <option value="partial">Partial</option>
                            <option value="fully">Fully Furnished</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Pet Friendly</label>
                        <select {...register("petFriendly")} className="w-full h-10 rounded-md border border-slate-200 px-3 py-2 text-sm">
                            <option value="no">No</option>
                            <option value="yes">Yes</option>
                            <option value="negotiable">Negotiable</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-6">
                <div className="flex items-center justify-between border-b pb-2">
                    <h3 className="text-lg font-semibold text-slate-900">Images</h3>
                    <Button type="button" variant="outline" size="sm" onClick={handleAddImage}>
                        <Plus className="w-4 h-4 mr-2" /> Add URL
                    </Button>
                </div>

                <div className="space-y-4">
                    {imageUrls.map((url, index) => (
                        <div key={index} className="flex gap-2">
                            <Input
                                value={url}
                                onChange={(e) => handleImageChange(index, e.target.value)}
                                placeholder="https://example.com/image.jpg"
                            />
                            {imageUrls.length > 1 && (
                                <Button type="button" variant="ghost" size="icon" onClick={() => handleRemoveImage(index)}>
                                    <Trash className="w-4 h-4 text-red-500" />
                                </Button>
                            )}
                        </div>
                    ))}
                    <p className="text-xs text-slate-500">Paste direct image URLs here (e.g. from Google Drive, Imgur, or Cloudinary)</p>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <Button type="button" variant="outline" onClick={() => router.back()}>
                    Cancel
                </Button>
                <Button type="submit" disabled={isLoading} className="bg-indigo-600 hover:bg-indigo-700 text-white min-w-[120px]">
                    {isLoading ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Saving...
                        </>
                    ) : (
                        <>
                            <Save className="mr-2 h-4 w-4" />
                            Save Property
                        </>
                    )}
                </Button>
            </div>
        </form>
    )
}
