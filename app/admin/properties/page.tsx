import Link from "next/link"
import { Plus } from "lucide-react"
import { prisma } from "@/lib/prisma"
import { PropertyTable } from "@/components/admin/PropertyTable"
import { Button } from "@/components/ui/button"

export const dynamic = 'force-dynamic'

export default async function PropertiesPage() {
    const properties = await prisma.property.findMany({
        orderBy: { createdAt: 'desc' },
        include: { images: true }
    })

    const propertiesWithDate = properties.map(p => ({
        ...p,
        price: Number(p.price),
        createdAt: new Date(p.createdAt)
    }))

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Properties</h1>
                    <p className="text-slate-500">Manage your real estate listings</p>
                </div>
                <Link href="/admin/properties/new">
                    <Button className="bg-indigo-600 hover:bg-indigo-700 text-white gap-2">
                        <Plus className="w-5 h-5" />
                        Add Property
                    </Button>
                </Link>
            </div>

            <PropertyTable properties={propertiesWithDate} />
        </div>
    )
}
