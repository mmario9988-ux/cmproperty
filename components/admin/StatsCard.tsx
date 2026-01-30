import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface StatsCardProps {
    title: string
    value: string
    icon: LucideIcon
    change?: string
    trend?: "up" | "down" | "neutral"
    description?: string
}

export function StatsCard({ title, value, icon: Icon, change, trend, description }: StatsCardProps) {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 rounded-lg bg-slate-50 text-slate-600">
                    <Icon className="h-6 w-6" />
                </div>
                {change && (
                    <span className={cn(
                        "text-xs font-semibold px-2 py-1 rounded-full",
                        trend === 'up' && "bg-green-100 text-green-700",
                        trend === 'down' && "bg-red-100 text-red-700",
                        trend === 'neutral' && "bg-slate-100 text-slate-700"
                    )}>
                        {change}
                    </span>
                )}
            </div>
            <h3 className="text-3xl font-bold text-slate-900 mb-1">{value}</h3>
            <p className="text-slate-500 text-sm font-medium">{title}</p>
            {description && <p className="text-slate-400 text-xs mt-1">{description}</p>}
        </div>
    )
}
