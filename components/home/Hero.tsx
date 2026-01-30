"use client"

import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { useState } from "react"

import Image from "next/image"

export function Hero() {
    const router = useRouter()
    const [searchQuery, setSearchQuery] = useState("")

    const handleSearch = () => {
        if (searchQuery.trim()) {
            router.push(`/properties?query=${encodeURIComponent(searchQuery)}`)
        } else {
            router.push('/properties')
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            handleSearch()
        }
    }

    return (
        <section className="relative h-[800px] flex items-center justify-center overflow-hidden">
            {/* Background Image & Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2671&auto=format&fit=crop"
                    alt="Luxury Home Background"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/60" />
            </div>

            <div className="relative z-10 container mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight text-white drop-shadow-lg">
                        <span className="text-white">รวมบ้านเช่าและขาย เชียงใหม่</span>
                        <br />
                        <span className="bg-gradient-to-r from-blue-300 via-indigo-300 to-purple-300 bg-clip-text text-transparent">
                            คัดสรรทำเลดี ราคาคุ้มค่า
                        </span>
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-xl text-slate-200 mb-10 max-w-2xl mx-auto font-light drop-shadow-md"
                >
                    เว็บไซต์ค้นหาอสังหาริมทรัพย์อันดับ 1 ในเชียงใหม่ อัปเดตห้องว่างจริง รูปตรงปก พร้อมบริการนัดชมโครงการและยื่นกู้ฟรี โดยทีมงานมืออาชีพ
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="max-w-3xl mx-auto bg-white p-2.5 rounded-full shadow-2xl shadow-indigo-100/50 flex items-center border border-slate-100 hover:shadow-indigo-200/50 transition-shadow duration-300"
                >
                    <div className="flex-1 px-4 md:px-6">
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="ค้นหาทำเล, ชื่อโครงการ, หรือสถานีรถไฟฟ้า..."
                            className="w-full h-12 text-slate-700 placeholder:text-slate-400 focus:outline-none bg-transparent text-lg"
                        />
                    </div>
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Button
                            size="lg"
                            onClick={handleSearch}
                            className="rounded-full px-8 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg border-0"
                        >
                            <Search className="h-5 w-5 mr-2" />
                            ค้นหา
                        </Button>
                    </motion.div>
                </motion.div>

                {/* Optional floating elements/badges could go here */}
            </div>
        </section>
    )
}
