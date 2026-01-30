import { StatsCard } from "@/components/admin/StatsCard"
import { AdminCharts } from "@/components/admin/AdminCharts"
import { prisma } from "@/lib/prisma"
import { Building, CheckCircle, Users, DollarSign } from "lucide-react"

export const dynamic = 'force-dynamic'

export default async function AdminDashboard() {
    // Fetch real stats
    const totalProperties = await prisma.property.count()
    const availableProperties = await prisma.property.count({ where: { availability: 'available' } })
    const soldProperties = await prisma.property.count({ where: { availability: 'sold' } })

    // Calculate total value (simple sum of prices for active listings)
    const totalValue = await prisma.property.aggregate({
        _sum: {
            price: true
        },
        where: {
            availability: 'available'
        }
    })

    // Calculate property type distribution
    const typeDistribution = await prisma.property.groupBy({
        by: ['type'],
        _count: {
            type: true
        }
    })

    // Format type data for charts
    const typeData = typeDistribution.map(item => ({
        name: item.type,
        value: item._count.type
    }))

    const statusData = [
        { name: 'available', value: availableProperties },
        { name: 'sold', value: soldProperties },
        { name: 'rented', value: await prisma.property.count({ where: { availability: 'rented' } }) },
        { name: 'reserved', value: await prisma.property.count({ where: { availability: 'reserved' } }) },
    ]

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
                <p className="text-slate-500">Overview of your real estate portfolio</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    title="Total Properties"
                    value={totalProperties.toString()}
                    icon={Building}
                    change="+2.5%"
                    trend="up"
                />
                <StatsCard
                    title="Available"
                    value={availableProperties.toString()}
                    icon={CheckCircle}
                />
                <StatsCard
                    title="Sold/Rented"
                    value={soldProperties.toString()}
                    icon={Users}
                />
                <StatsCard
                    title="Portfolio Value"
                    value={`฿${(Number(totalValue._sum.price || 0) / 1000000).toFixed(1)}M`}
                    icon={DollarSign}
                />
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <h2 className="text-xl font-bold text-slate-800 mb-6">Property Analytics</h2>
                <div className="h-[400px]">
                    <AdminCharts typeData={typeData} statusData={statusData} />
                </div>
            </div>
        </div>
    )
}
