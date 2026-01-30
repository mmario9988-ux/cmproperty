import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

// Get Single Property
export async function GET(
    request: NextRequest,
    props: { params: Promise<{ id: string }> }
) {
    const params = await props.params;
    try {
        const property = await prisma.property.findUnique({
            where: { id: params.id },
            include: { images: true }
        })

        if (!property) {
            return NextResponse.json({ error: "Property not found" }, { status: 404 })
        }

        return NextResponse.json(property)
    } catch (error) {
        return NextResponse.json({ error: "Server error" }, { status: 500 })
    }
}

// Update Property
export async function PUT(
    request: NextRequest,
    props: { params: Promise<{ id: string }> }
) {
    const params = await props.params;
    try {
        const body = await request.json()
        const { images, id, createdAt, updatedAt, userId, ...data } = body

        // Update basic fields
        await prisma.property.update({
            where: { id: params.id },
            data: {
                ...data,
            }
        })

        // Handle Images Update (Replacement Strategy for simplicity)
        if (images) {
            // Delete existing
            await prisma.image.deleteMany({
                where: { propertyId: params.id }
            })

            // Create new
            if (images.length > 0) {
                await prisma.image.createMany({
                    data: images.map((img: { url: string }) => ({
                        url: img.url,
                        propertyId: params.id,
                        isMain: false
                    }))
                })
            }
        }

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error("Error updating property:", error)
        return NextResponse.json({ error: "Update failed" }, { status: 500 })
    }
}

// Delete Property
export async function DELETE(
    request: NextRequest,
    props: { params: Promise<{ id: string }> }
) {
    const params = await props.params;
    try {
        await prisma.property.delete({
            where: { id: params.id }
        })

        return NextResponse.json({ success: true })
    } catch (error) {
        return NextResponse.json({ error: "Delete failed" }, { status: 500 })
    }
}
