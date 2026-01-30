import { prisma } from "@/lib/prisma"
import { PropertyForm } from "@/components/admin/PropertyForm"
import { notFound } from "next/navigation"

interface PageProps {
    params: Promise<{ id: string }>
}

export default async function EditPropertyPage({ params }: PageProps) {
    const { id } = await params
    const property = await prisma.property.findUnique({
        where: { id },
        include: { images: true }
    })

    if (!property) {
        notFound()
    }

    // Convert Decimals to numbers for form compatibility
    const formattedProperty = {
        ...property,
        price: Number(property.price),
    }

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Edit Property</h1>
                <p className="text-slate-500">Update property details.</p>
            </div>

            <PropertyForm initialData={formattedProperty} isEditing={true} />
        </div>
    )
}
