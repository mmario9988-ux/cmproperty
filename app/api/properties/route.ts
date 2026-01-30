import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function POST(req: NextRequest) {
    try {
        const body = await req.json()
        const { images, ...data } = body

        // Remove ID if present (should not happen in POST but safety check)
        delete (data as any).id

        const property = await prisma.property.create({
            data: {
                ...data,
                // Handle Images relation
                images: {
                    create: images.map((img: { url: string }) => ({
                        url: img.url,
                        isMain: false // Default logic or basic implementation
                    }))
                },
                // Default User (Admin)
                // In a real app, this should come from session. 
                // For now, attaching to the first user or creating a placeholder/admin user if needed.
                // Assuming database has at least one user or schema allows creating one.
                // Since this is a restricted admin area, we can look up an admin user.
                user: {
                    connectOrCreate: {
                        where: { email: "admin@example.com" },
                        create: {
                            email: "admin@example.com",
                            password: "hashed_password_placeholder",
                            role: "ADMIN"
                        }
                    }
                }
            }
        })

        return NextResponse.json(property)
    } catch (error) {
        console.error("Error creating property:", error)
        // Fallback: If creation fails due to missing user, might need to handle seeding admin user or check your User table.
        return NextResponse.json(
            { error: "Error creating property" },
            { status: 500 }
        )
    }
}
