"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import Link from "next/link"
import { useActionState, useState, ChangeEvent } from "react"
import { createProperty, updateProperty, State } from "@/lib/actions/property"
import { Button } from "@/components/ui/button"
import { Loader2, X, UploadCloud } from "lucide-react"
import Image from "next/image"

const FormSchema = z.object({
    title: z.string().min(3, "Title is required"),
    description: z.string().min(10, "Description is required"),
    price: z.coerce.number().positive("Price must be positive"),
    type: z.enum(["HOUSE", "CONDO", "TOWNHOUSE", "LAND", "COMMERCIAL"]),
    status: z.enum(["FOR_SALE", "FOR_RENT"]),
    availability: z.enum(["available", "sold", "rented", "reserved"]),
    address: z.string().min(5, "Address is required"),
    city: z.string().min(2, "City is required"),
    bedrooms: z.coerce.number().int().min(0, "Cannot be negative"),
    bathrooms: z.coerce.number().int().min(0, "Cannot be negative"),
    squareFeet: z.preprocess(
        (a) => (a === "" ? undefined : Number(a)),
        z.number().positive().optional()
    ),
    // Amenities
    airConditioners: z.coerce.number().int().min(0),
    waterHeaters: z.coerce.number().int().min(0),
    parkingSpots: z.coerce.number().int().min(0),
    furniture: z.enum(["none", "partial", "full"]),
    appliances: z.enum(["none", "partial", "full"]),
    petFriendly: z.enum(["no", "yes", "negotiable"]),
})

// We need to define the shape of initialData. 
// It comes from Prisma, so it has standard fields + images relation.
interface PropertyFormProps {
    initialData?: {
        id: string
        title: string
        description: string
        price: number
        type: string
        status: string
        availability: string
        address: string
        city: string
        bedrooms: number
        bathrooms: number

        squareFeet?: number | null
        // Amenities
        airConditioners: number
        waterHeaters: number
        parkingSpots: number
        furniture: string
        appliances: string
        petFriendly: string
        images: { url: string, isMain: boolean }[]
    }
}

export function PropertyForm({ initialData }: PropertyFormProps) {
    const initialState: State = { message: null, errors: {} }

    // Choose action based on mode
    const action = initialData
        ? updateProperty.bind(null, initialData.id)
        : createProperty

    const [state, formAction, isPending] = useActionState(action, initialState)

    const [files, setFiles] = useState<File[]>([])
    // Initialize previews from initialData if available
    const [previews, setPreviews] = useState<string[]>(
        initialData?.images.map(img => img.url) || []
    )

    const {
        register,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(FormSchema),
        defaultValues: initialData ? {
            title: initialData.title,
            description: initialData.description,
            price: Number(initialData.price),
            type: initialData.type as any,
            status: initialData.status as any,
            availability: initialData.availability as any,
            address: initialData.address,
            city: initialData.city,
            bedrooms: initialData.bedrooms,
            bathrooms: initialData.bathrooms,
            squareFeet: initialData.squareFeet || undefined,
            airConditioners: initialData.airConditioners,
            waterHeaters: initialData.waterHeaters,
            parkingSpots: initialData.parkingSpots,
            furniture: initialData.furniture as any,
            appliances: initialData.appliances as any,
            petFriendly: initialData.petFriendly as any,
        } : {
            status: "FOR_SALE",
            availability: "available",
            type: "HOUSE",
            bedrooms: 0,
            bathrooms: 0,
            // Defaults
            airConditioners: 0,
            waterHeaters: 0,
            parkingSpots: 0,
            furniture: "none",
            appliances: "none",
            petFriendly: "no",
        }
    })

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const newFiles = Array.from(e.target.files)

            // Append new files
            setFiles(prev => [...prev, ...newFiles])

            // Generate previews for new files
            const newPreviews = newFiles.map(file => URL.createObjectURL(file))
            setPreviews(prev => [...prev, ...newPreviews])
        }
    }

    const removeFile = (index: number) => {
        setFiles(prev => prev.filter((_, i) => i !== index))

        // Revoke URL to prevent memory leaks
        URL.revokeObjectURL(previews[index])
        setPreviews(prev => prev.filter((_, i) => i !== index))
    }

    return (
        <form action={formAction} className="space-y-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Title */}
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
                        <input
                            {...register("title")}
                            type="text"
                            placeholder="e.g. Modern Villa with Sea View"
                            className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 bg-white"
                        />
                        {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
                        {state.errors?.title && <p className="text-red-500 text-xs mt-1">{state.errors.title[0]}</p>}
                    </div>

                    {/* Price */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">ราคา (บาท)</label>
                        <input
                            {...register("price")}
                            type="number"
                            placeholder="เช่น 2500000"
                            className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 bg-white"
                        />
                        {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price.message}</p>}
                        {state.errors?.price && <p className="text-red-500 text-xs mt-1">{state.errors.price[0]}</p>}

                    </div>

                    {/* Type & Status */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
                            <select
                                {...register("type")}
                                className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-slate-900"
                            >
                                <option value="HOUSE">House</option>
                                <option value="CONDO">Condo</option>
                                <option value="TOWNHOUSE">Townhouse</option>
                                <option value="LAND">Land</option>
                                <option value="COMMERCIAL">Commercial</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                            <select
                                {...register("status")}
                                className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-slate-900"
                            >
                                <option value="FOR_SALE">For Sale</option>
                                <option value="FOR_RENT">For Rent</option>
                            </select>
                        </div>
                    </div>

                    {/* Availability */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">สถานะประกาศ (Availability)</label>
                        <select
                            {...register("availability")}
                            className="w-full p-2 border border-slate-200 rounded-lg bg-yellow-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900"
                        >
                            <option value="available">✅ ว่าง (Available)</option>
                            <option value="reserved">🟠 ติดจอง (Reserved)</option>
                            <option value="sold">🔴 ขายแล้ว (Sold)</option>
                            <option value="rented">🔴 เช่าแล้ว (Rented)</option>
                        </select>
                    </div>



                    {/* Address */}
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
                        <input
                            {...register("address")}
                            type="text"
                            placeholder="e.g. 123 Main St"
                            className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 bg-white"
                        />
                        {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
                        {state.errors?.address && <p className="text-red-500 text-xs mt-1">{state.errors.address[0]}</p>}
                    </div>

                    {/* City */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">City</label>
                        <input
                            {...register("city")}
                            type="text"
                            placeholder="e.g. New York"
                            className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 bg-white"
                        />
                        {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>}
                        {state.errors?.city && <p className="text-red-500 text-xs mt-1">{state.errors.city[0]}</p>}
                    </div>

                    {/* Specs */}
                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Bedrooms</label>
                            <input {...register("bedrooms")} type="number" className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 bg-white" />
                            {errors.bedrooms && <p className="text-red-500 text-xs mt-1">{errors.bedrooms.message}</p>}
                            {state.errors?.bedrooms && <p className="text-red-500 text-xs mt-1">{state.errors.bedrooms[0]}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Bathrooms</label>
                            <input {...register("bathrooms")} type="number" className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 bg-white" />
                            {errors.bathrooms && <p className="text-red-500 text-xs mt-1">{errors.bathrooms.message}</p>}
                            {state.errors?.bathrooms && <p className="text-red-500 text-xs mt-1">{state.errors.bathrooms[0]}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">พื้นที่ (ตร.วา)</label>
                            <input {...register("squareFeet")} placeholder="เช่น 50" type="number" className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 bg-white" />
                            {errors.squareFeet && <p className="text-red-500 text-xs mt-1">{errors.squareFeet.message}</p>}
                            {state.errors?.squareFeet && <p className="text-red-500 text-xs mt-1">{state.errors.squareFeet[0]}</p>}
                        </div>
                    </div>



                    {/* Security & Amenities */}
                    <div className="md:col-span-2">
                        <h3 className="text-lg font-medium text-slate-800 mb-4 border-b pb-2">Amenities & Facilities</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                            {/* Row 1: Numbers */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Air Conditioners</label>
                                <input {...register("airConditioners")} type="number" className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 bg-white" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Water Heaters</label>
                                <input {...register("waterHeaters")} type="number" className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 bg-white" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Parking Spots</label>
                                <input {...register("parkingSpots")} type="number" className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 bg-white" />
                            </div>

                            {/* Row 2: Selects */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Furniture</label>
                                <select {...register("furniture")} className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-slate-900">
                                    <option value="none">None</option>
                                    <option value="partial">Partial</option>
                                    <option value="full">Full Furnished</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Appliances</label>
                                <select {...register("appliances")} className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-slate-900">
                                    <option value="none">None</option>
                                    <option value="partial">Partial</option>
                                    <option value="full">Full</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Pet Friendly</label>
                                <select {...register("petFriendly")} className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-slate-900">
                                    <option value="no">No</option>
                                    <option value="yes">Yes</option>
                                    <option value="negotiable">Negotiable</option>
                                </select>
                            </div>
                        </div>
                    </div>


                    {/* Description */}
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                        <textarea
                            {...register("description")}
                            rows={4}
                            className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 bg-white"
                            placeholder="Describe the property..."
                        />
                        {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
                        {state.errors?.description && <p className="text-red-500 text-xs mt-1">{state.errors.description[0]}</p>}
                    </div>

                    {/* Image Upload Area */}
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-slate-700 mb-2">Property Images (Select Multiple)</label>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                            {previews.map((src, index) => (
                                <div key={index} className={`relative aspect-square rounded-lg overflow-hidden border-2 group ${index === 0 ? 'border-indigo-500 shadow-md ring-2 ring-indigo-200' : 'border-slate-200'}`}>
                                    <Image
                                        src={src}
                                        alt={`Preview ${index}`}
                                        fill
                                        className="object-cover"
                                    />

                                    {/* Cover Badge */}
                                    {index === 0 && (
                                        <div className="absolute top-2 left-2 bg-indigo-600 text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded-full shadow-sm z-10">
                                            ★ รูปปก (Cover)
                                        </div>
                                    )}

                                    {/* Remove Button */}
                                    <button
                                        type="button"
                                        onClick={() => removeFile(index)}
                                        className="absolute top-2 right-2 bg-white/90 text-red-500 p-1 rounded-full hover:bg-white hover:text-red-600 transition-colors shadow-sm opacity-0 group-hover:opacity-100 focus:opacity-100"
                                        aria-label="Remove image"
                                        title="Remove image"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                </div>
                            ))}

                            {/* Upload Button Block */}
                            <label className="cursor-pointer border-2 border-dashed border-slate-300 rounded-lg flex flex-col items-center justify-center aspect-square hover:bg-slate-50 hover:border-indigo-400 transition-colors bg-slate-50/50">
                                <div className="p-3 bg-indigo-50 rounded-full mb-2 text-indigo-500">
                                    <UploadCloud className="h-6 w-6" />
                                </div>
                                <span className="text-sm font-medium text-slate-600">Add Images</span>
                                <input
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    className="hidden"
                                    onChange={handleFileChange}
                                />
                            </label>
                        </div>
                        <p className="text-xs text-slate-400">
                            First image will be used as the cover. You can upload up to 10 images.
                        </p>

                        {/* Hidden Input to actually pass files to the server action! 
                            Wait, hidden inputs can't hold File objects for standard form submission in that way.
                            Since we use 'action={formAction}', the formData will automatically contain fields from the form.
                            BUT 'input type="file"' only contains *currently* selected files in that input.
                            We have a custom 'files' state. We need to append these to the FormData manually.
                            
                            Workaround: We use the input directly for selection, but for *submission*, 
                            UseActionState doesn't easily let us intercept and modify FormData passed to the server action 
                            unless we wrap the action or use onSubmit.
                            
                            Actually, simpler: We keep the <input type="file" multiple name="images" /> but we need to control it.
                            Controlled file inputs are hard.
                            
                            Alternative: We will just rely on the user selecting all files at once? 
                            The user asked for "Append" logic ("เอาไฟล์ใหม่ไปต่อท้าย").
                            This implies we MUST handle the FormData formatting manually.
                            
                            Solution: We wrap the formAction.
                         */}
                    </div>
                </div>

                <div className="mt-8 flex justify-end gap-4">
                    <Link href="/admin/properties">
                        <Button variant="outline" type="button">Cancel</Button>
                    </Link>

                    {/* 
                        We intercept the submit button to invoke a custom handler 
                        that ensures our 'files' state is sent.
                        However, 'formAction' from useActionState is a dispatch function.
                        We can create a new FormData, populate it, and call formAction(newFormData).
                    */}
                    <Button
                        type="submit"
                        disabled={isPending}
                        className="bg-indigo-600 hover:bg-indigo-700 min-w-[120px]"
                        formAction={(formData) => {
                            // Append our state files to the formData
                            // First, remove any 'images' that might have come from the input itself (if we gave it a name)
                            formData.delete("images")

                            files.forEach((file) => {
                                formData.append("images", file)
                            })

                            formAction(formData)
                        }}
                    >
                        {isPending ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Saving...
                            </>
                        ) : (
                            initialData ? "Update Property" : "Create Property"
                        )}
                    </Button>
                </div>

                {state.message && (
                    <div className="mt-4 p-4 bg-red-50 text-red-600 rounded-md text-sm border border-red-100">
                        {state.message}
                    </div>
                )}
            </div>
        </form>
    )
}
