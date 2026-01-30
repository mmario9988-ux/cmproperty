"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { usePathname } from "next/navigation"
import { motion, useScroll, useMotionValueEvent } from "framer-motion"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import Image from "next/image"

export function Navbar() {
    const pathname = usePathname()

    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const { scrollY } = useScroll()

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 50)
    })

    // Hide Navbar on Admin and Dashboard pages
    if (pathname.includes('/admin') || pathname.includes('/dashboard')) {
        return null
    }

    const isHomePage = pathname === "/"
    const isTransparent = isHomePage && !isScrolled

    // Styles based on state
    // If not home, or if scrolled: white background, dark text
    // If home and not scrolled: transparent background, white text

    const navbarBgClass = isTransparent
        ? "bg-transparent py-4"
        : "bg-white/95 backdrop-blur-sm shadow-sm py-2" // slightly opaque white for better readability

    const textColorClass = isTransparent
        ? "text-white hover:text-white/80"
        : "text-slate-600 hover:text-indigo-600"

    const activeLinkClass = isTransparent
        ? "text-white font-bold"
        : "text-indigo-600 font-bold"

    const hamburgerColor = isTransparent ? "text-white" : "text-slate-900"

    // Specific check for signed in button style
    const signInButtonClass = isTransparent
        ? "text-white hover:bg-white/10 hover:text-white"
        : "text-slate-600 hover:text-indigo-600 hover:bg-indigo-50"

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Properties", href: "/properties" },
        { name: "About", href: "/about" },
        { name: "Contact", href: "/contact" },
    ]

    return (
        <motion.nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navbarBgClass}`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="font-kanit font-bold text-2xl tracking-tighter flex items-center gap-2">
                        <div className="relative h-24 w-24 md:h-28 md:w-28 transition-all duration-300">
                            <Image
                                src="/logo.png"
                                alt="EstatePlatform Logo"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`text-sm font-medium transition-colors ${pathname === link.href ? activeLinkClass : textColorClass
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Auth Buttons */}
                    <div className="hidden md:flex items-center gap-4">
                        <Link href="/login">
                            <Button variant="ghost" className={signInButtonClass}>
                                Sign In
                            </Button>
                        </Link>
                        <Link href="#">
                            <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg shadow-indigo-500/30 rounded-full px-6 opacity-50 cursor-not-allowed">
                                Sign Up (N/A)
                            </Button>
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className={`md:hidden p-2 ${hamburgerColor}`}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X className="text-slate-600" /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="md:hidden bg-white border-t border-slate-100 shadow-xl"
                >
                    <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`font-medium py-2 ${pathname === link.href ? "text-indigo-600" : "text-slate-600 hover:text-indigo-600"}`}
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-slate-100">
                            <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                                <Button variant="ghost" className="w-full justify-start text-slate-600">Sign In</Button>
                            </Link>
                            <Link href="#" onClick={() => setIsMobileMenuOpen(false)}>
                                <Button className="w-full bg-indigo-600 text-white opacity-50">Sign Up (Coming Soon)</Button>
                            </Link>
                        </div>
                    </div>
                </motion.div>
            )}
        </motion.nav>
    )
}
