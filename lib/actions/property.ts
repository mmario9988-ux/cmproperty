"use server"

import { z } from "zod"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
// Create local Enums to fix import error until Prisma client is generated
const PropertyStatus = {
    FOR_SALE: "FOR_SALE",
    FOR_RENT: "FOR_RENT"
} as const;

const PropertyType = {
    HOUSE: "HOUSE",
    CONDO: "CONDO",
    TOWNHOUSE: "TOWNHOUSE",
    LAND: "LAND",
    COMMERCIAL: "COMMERCIAL"
} as const;
import { writeFile } from "fs/promises"
import { join } from "path"
import { mkdir } from "fs/promises"

const PropertySchema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters"),
    description: z.string().min(10, "Description must be at least 10 characters"),
    price: z.coerce.number().positive("Price must be a positive number"),
    type: z.nativeEnum(PropertyType),
    status: z.nativeEnum(PropertyStatus),
    availability: z.string().optional(),
    address: z.string().min(5, "Address must be at least 5 characters"),
    city: z.string().min(2, "City is required"),
    bedrooms: z.coerce.number().int().min(0),
    bathrooms: z.coerce.number().int().min(0),
    squareFeet: z.preprocess(
        (a) => (a === "" ? undefined : Number(a)),
        z.number().positive().optional()
    ),
    // Amenities
    airConditioners: z.coerce.number().int().min(0).default(0),
    waterHeaters: z.coerce.number().int().min(0).default(0),
    parkingSpots: z.coerce.number().int().min(0).default(0),
    furniture: z.enum(["none", "partial", "full"]).default("none"),
    appliances: z.enum(["none", "partial", "full"]).default("none"),
    petFriendly: z.enum(["no", "yes", "negotiable"]).default("no"),
    // Images are handled separately via formData
})

export type State = {
    errors?: {
        [key: string]: string[]
    }
    message?: string | null
}

export async function createProperty(prevState: State, formData: FormData) {
    const validatedFields = PropertySchema.safeParse({
        title: formData.get("title"),
        description: formData.get("description"),
        price: formData.get("price"),
        type: formData.get("type"),

        status: formData.get("status"),
        availability: formData.get("availability"),
        address: formData.get("address"),
        city: formData.get("city"),
        bedrooms: formData.get("bedrooms"),
        bathrooms: formData.get("bathrooms"),

        squareFeet: formData.get("squareFeet"),
        // Amenities
        airConditioners: formData.get("airConditioners"),
        waterHeaters: formData.get("waterHeaters"),
        parkingSpots: formData.get("parkingSpots"),
        furniture: formData.get("furniture"),
        appliances: formData.get("appliances"),
        petFriendly: formData.get("petFriendly"),
    })

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Missing Fields. Failed to Create Property.",
        }
    }

    const data = validatedFields.data

    // Handle Multiple Images
    const imageFiles = formData.getAll("images") as File[]
    const imageUrls: string[] = []

    // Ensure uploads directory exists
    const uploadDir = join(process.cwd(), "public", "uploads")
    try {
        await mkdir(uploadDir, { recursive: true })
    } catch (e) {
        console.error("Failed to ensure upload dir:", e)
    }

    for (const file of imageFiles) {
        if (file.size > 0 && file.name !== "undefined") {
            try {
                const bytes = await file.arrayBuffer()
                const buffer = Buffer.from(bytes)

                // Unique filename: timestamp-random-sanitizedname
                const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1E9)}`
                const filename = `${uniqueSuffix}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "")}`
                const filepath = join(uploadDir, filename)

                await writeFile(filepath, buffer)
                imageUrls.push(`/uploads/${filename}`)
            } catch (error) {
                console.error("Error uploading file:", file.name, error)
                // Continue with other files or fail? Let's continue but log it.
            }
        }
    }

    // Fallback if no images
    if (imageUrls.length === 0) {
        imageUrls.push("/placeholder.jpg")
    }

    // Mock User ID
    const MOCK_USER_ID = "cm6dae4bc0000abc123456789"

    try {
        let user = await prisma.user.findFirst()
        if (!user) {
            user = await prisma.user.create({
                data: {
                    id: MOCK_USER_ID,
                    name: "Demo Admin",
                    email: "admin@demo.com",
                    password: "hashedpassword",
                    role: "ADMIN"
                }
            })
        }

        await prisma.property.create({
            data: {
                ...data,
                userId: user.id,
                images: {
                    create: imageUrls.map((url, index) => ({
                        url,
                        isMain: index === 0
                    }))
                }
            },
        })
    } catch (error) {
        console.error("Database Error:", error)
        return {
            message: "Database Error: Failed to Create Property.",
        }
    }

    revalidatePath("/admin/properties")
    redirect("/admin/properties")
}

export async function updateProperty(id: string, prevState: State, formData: FormData) {
    const validatedFields = PropertySchema.safeParse({
        title: formData.get("title"),
        description: formData.get("description"),
        price: formData.get("price"),
        type: formData.get("type"),

        status: formData.get("status"),
        availability: formData.get("availability"),
        address: formData.get("address"),
        city: formData.get("city"),
        bedrooms: formData.get("bedrooms"),
        bathrooms: formData.get("bathrooms"),

        squareFeet: formData.get("squareFeet"),
        // Amenities
        airConditioners: formData.get("airConditioners"),
        waterHeaters: formData.get("waterHeaters"),
        parkingSpots: formData.get("parkingSpots"),
        furniture: formData.get("furniture"),
        appliances: formData.get("appliances"),
        petFriendly: formData.get("petFriendly"),
    })

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Missing Fields. Failed to Update Property.",
        }
    }

    const data = validatedFields.data

    // Handle New Images (Append)
    const imageFiles = formData.getAll("images") as File[]
    const uploadDir = join(process.cwd(), "public", "uploads")
    // Note: In a real app we might handle existing images ordering/deletion here.
    // For now we just append new ones if any.

    // We also need to see if we should delete old images?
    // The simplified requirement says "Reuse Form" and "Update".  
    // We'll stick to basic update of fields + appending new images for now unless requested otherwise.
    // However, the form state `files` only sends *new* files. Existing images are just previews.

    // Actually, handling existing images in a form that only sends `files` is tricky.
    // We might need to know which existing images to KEEP or DELETE.
    // For this step, let's focus on updating text fields and appending new images.

    const newImageUrls: string[] = []

    try {
        await mkdir(uploadDir, { recursive: true })
    } catch (e) {
        console.error("Failed to ensure upload dir:", e)
    }

    for (const file of imageFiles) {
        if (file.size > 0 && file.name !== "undefined") {
            try {
                const bytes = await file.arrayBuffer()
                const buffer = Buffer.from(bytes)
                const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1E9)}`
                const filename = `${uniqueSuffix}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "")}`
                const filepath = join(uploadDir, filename)
                await writeFile(filepath, buffer)
                newImageUrls.push(`/uploads/${filename}`)
            } catch (error) {
                console.error("Error uploading file:", file.name, error)
            }
        }
    }

    try {
        // Prepare update data
        const updateData: any = { ...data }

        // If we have new images, we create them. 
        // Note: SQLite relation is one-to-many. We can just create new Image records linked to this property.
        if (newImageUrls.length > 0) {
            updateData.images = {
                create: newImageUrls.map((url) => ({
                    url,
                    isMain: false // Appended images are not main by default? Or logic needed.
                }))
            }
        }

        await prisma.property.update({
            where: { id },
            data: {
                ...updateData,
                availability: formData.get('availability') as string,
            },
        })
    } catch (error) {
        console.error("Database Error:", error)
        return {
            message: "Database Error: Failed to Update Property.",
        }
    }

    revalidatePath("/admin/properties")
    redirect("/admin/properties")
}
