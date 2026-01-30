import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { PropertyCard, PropertyProps } from "@/components/property/PropertyCard";

// บังคับให้โหลดข้อมูลใหม่ทุกครั้ง (แก้ปัญหา Cache)
export const dynamic = 'force-dynamic';
export const revalidate = 0;

const ITEMS_PER_PAGE = 6;

async function getProperties(query: string, page: number) {
    const skip = (page - 1) * ITEMS_PER_PAGE;

    // Logic ค้นหา (Search)
    const whereClause: any = {};
    if (query) {
        whereClause.OR = [
            { title: { contains: query } },
            { description: { contains: query } },
            { address: { contains: query } },
            { city: { contains: query } },
        ];
    }
    // หมายเหตุ: ไม่มีการกรอง availability (แสดงทั้งหมด: Sold, Rented, Available)

    const [properties, totalCount] = await Promise.all([
        prisma.property.findMany({
            where: whereClause,
            skip: skip,
            take: ITEMS_PER_PAGE,
            orderBy: { createdAt: 'desc' },
            include: { images: true },
        }),
        prisma.property.count({ where: whereClause }),
    ]);

    return { properties, totalCount };
}

export default async function PropertiesPage(props: { searchParams: Promise<{ query?: string; page?: string }> }) {
    const searchParams = await props.searchParams;
    const query = searchParams.query || '';
    const currentPage = Number(searchParams.page) || 1;

    const { properties, totalCount } = await getProperties(query, currentPage);
    const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE);

    return (
        <div className="min-h-screen bg-white">
            <div className="container mx-auto px-4 py-8">
                {/* Debug Banner - เพื่อยืนยันว่าไฟล์ใหม่ทำงานจริง */}
                <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 mb-6" role="alert">
                    <p className="font-bold">System Update:</p>
                    <p>Showing All {totalCount} Properties (Page {currentPage} of {totalPages})</p>
                </div>

                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-slate-900">Properties</h1>
                </div>

                {/* Grid แสดงรายการบ้าน */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                    {properties.map((property) => {
                        const mappedProperty: PropertyProps = {
                            id: property.id,
                            title: property.title,
                            price: Number(property.price),
                            address: property.address,
                            bedrooms: property.bedrooms,
                            bathrooms: property.bathrooms,
                            squareFeet: property.squareFeet || 0,
                            image: property.images[0]?.url || "https://images.unsplash.com/photo-1600596542815-e32c8cc22bc9?q=80&w=1000&auto=format&fit=crop",
                            status: property.status as "FOR_SALE" | "FOR_RENT",
                            availability: property.availability,
                            parkingSpots: property.parkingSpots,
                            furniture: property.furniture,
                            petFriendly: property.petFriendly,
                            airConditioners: property.airConditioners,
                            waterHeaters: property.waterHeaters,
                            appliances: property.appliances,
                        };

                        return (
                            <Link href={`/properties/${property.id}`} key={property.id} className="block group">
                                <PropertyCard property={mappedProperty} />
                            </Link>
                        );
                    })}
                </div>

                {/* Pagination Controls (วางแยกออกมาด้านล่างสุดให้เห็นชัดๆ) */}
                {totalPages > 1 && (
                    <div className="flex justify-center items-center gap-4 py-8 border-t mt-8">
                        {/* ปุ่ม Previous */}
                        <Link
                            href={`/properties?page=${currentPage - 1}${query ? `&query=${query}` : ''}`}
                            className={`px-4 py-2 rounded border ${currentPage <= 1 ? 'bg-gray-100 text-gray-400 pointer-events-none' : 'bg-white hover:bg-gray-50 text-gray-700'}`}
                        >
                            Previous
                        </Link>

                        <span className="text-gray-600">
                            Page {currentPage} of {totalPages}
                        </span>

                        {/* ปุ่ม Next */}
                        <Link
                            href={`/properties?page=${currentPage + 1}${query ? `&query=${query}` : ''}`}
                            className={`px-4 py-2 rounded border ${currentPage >= totalPages ? 'bg-gray-100 text-gray-400 pointer-events-none' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
                        >
                            Next
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
