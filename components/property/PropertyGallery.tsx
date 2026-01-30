"use client"

import { useState } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PropertyGalleryProps {
    images: string[]
    title: string
}

export function PropertyGallery({ images, title }: PropertyGalleryProps) {
    const [isLightboxOpen, setIsLightboxOpen] = useState(false)
    const [currentImageIndex, setCurrentImageIndex] = useState(0)

    const openLightbox = (index: number) => {
        setCurrentImageIndex(index)
        setIsLightboxOpen(true)
    }

    const closeLightbox = () => {
        setIsLightboxOpen(false)
    }

    const nextImage = (e?: React.MouseEvent) => {
        e?.stopPropagation()
        setCurrentImageIndex((prev) => (prev + 1) % images.length)
    }

    const prevImage = (e?: React.MouseEvent) => {
        e?.stopPropagation()
        setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
    }

    return (
        <>
            {/* Mobile Gallery (Horizontal Scroll / Single View) */}
            <div className="md:hidden mb-8">
                <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-sm" onClick={() => openLightbox(0)}>
                    <Image
                        src={images[0]}
                        alt={title}
                        fill
                        className="object-cover"
                        priority
                    />
                    {images.length > 1 && (
                        <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded-md">
                            1 / {images.length} Photos
                        </div>
                    )}
                </div>
                {/* Optional: Small filmstrip below for mobile */}
                {images.length > 1 && (
                    <div className="flex gap-2 mt-2 overflow-x-auto pb-2 scrollbar-hide">
                        {images.slice(1).map((img, idx) => (
                            <div
                                key={idx}
                                className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden cursor-pointer"
                                onClick={() => openLightbox(idx + 1)}
                            >
                                <Image
                                    src={img}
                                    alt={`${title} - ${idx + 2}`}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Desktop Gallery (Grid) */}
            <div className="hidden md:grid grid-cols-4 gap-2 h-[500px] mb-10 rounded-xl overflow-hidden shadow-sm bg-white">
                {/* Main Large Image */}
                <div
                    className="col-span-2 row-span-2 relative group cursor-pointer h-full"
                    onClick={() => openLightbox(0)}
                >
                    <Image
                        src={images[0]}
                        alt={title}
                        fill
                        className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-50 group-hover:opacity-30 transition-opacity" />
                </div>

                {/* Sub Images */}
                <div className="col-span-1 row-span-1 relative group cursor-pointer h-full overflow-hidden" onClick={() => openLightbox(1)}>
                    <Image src={images[1] || images[0]} alt="Gallery 2" fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="col-span-1 row-span-1 relative group cursor-pointer h-full overflow-hidden" onClick={() => openLightbox(2)}>
                    <Image src={images[2] || images[0]} alt="Gallery 3" fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="col-span-1 row-span-1 relative group cursor-pointer h-full overflow-hidden" onClick={() => openLightbox(3)}>
                    <Image src={images[3] || images[0]} alt="Gallery 4" fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105" />
                </div>

                {/* Last Image with Overlay */}
                <div className="col-span-1 row-span-1 relative group cursor-pointer h-full overflow-hidden" onClick={() => openLightbox(4)}>
                    <Image src={images[4] || images[0]} alt="Gallery 5" fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105" />
                    {images.length > 5 && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center hover:bg-black/60 transition-colors">
                            <span className="text-white font-bold text-lg">+{images.length - 5} More</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Lightbox Modal */}
            {isLightboxOpen && (
                <div className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center backdrop-blur-sm p-4">
                    <button
                        onClick={closeLightbox}
                        className="absolute top-6 right-6 text-white/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors z-50"
                        title="Close lightbox"
                        aria-label="Close lightbox"
                    >
                        <X size={32} />
                    </button>

                    <button
                        onClick={prevImage}
                        className="absolute left-4 text-white/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors z-50 hidden md:block"
                        title="Previous image"
                        aria-label="Previous image"
                    >
                        <ChevronLeft size={40} />
                    </button>

                    <div className="relative w-full max-w-6xl h-[80vh] flex items-center justify-center">
                        <Image
                            src={images[currentImageIndex]}
                            alt={`Fullscreen ${currentImageIndex + 1}`}
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>

                    <button
                        onClick={nextImage}
                        className="absolute right-4 text-white/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors z-50 hidden md:block"
                        title="Next image"
                        aria-label="Next image"
                    >
                        <ChevronRight size={40} />
                    </button>

                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/80 font-medium bg-black/50 px-4 py-2 rounded-full backdrop-blur-md">
                        {currentImageIndex + 1} / {images.length}
                    </div>
                </div>
            )}
        </>
    )
}
