import { PropertyForm } from "@/components/admin/PropertyForm"

export default function NewPropertyPage() {
    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Add New Property</h1>
                <p className="text-slate-500">Fill in the details below to list a new property.</p>
            </div>

            <PropertyForm />
        </div>
    )
}
