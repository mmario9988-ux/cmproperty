import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin, Home } from "lucide-react"
import Image from "next/image"

export function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div>
                        <Link href="/" className="flex items-center gap-2 mb-6 group">
                            <div className="relative h-28 w-28 md:h-32 md:w-32">
                                <Image
                                    src="/logo.png"
                                    alt="EstatePlatform Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <span className="font-kanit bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-bold text-xl">cmproperty.vercel.app</span>
                        </Link>
                        <p className="text-slate-400 mb-6 leading-relaxed">
                            Discover the future of real estate. We combine cutting-edge technology with premium property listings to help you find your dream home effortlessly.
                        </p>
                        <div className="flex gap-4">
                            {[{ Icon: Facebook, label: "Facebook" }, { Icon: Twitter, label: "Twitter" }, { Icon: Instagram, label: "Instagram" }, { Icon: Linkedin, label: "LinkedIn" }].map(({ Icon, label }, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    aria-label={label}
                                    className="bg-slate-800 p-2.5 rounded-full hover:bg-indigo-600 hover:text-white transition-all duration-300"
                                >
                                    <Icon className="h-5 w-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
                        <ul className="space-y-4">
                            {[
                                { name: "Home", href: "/" },
                                { name: "Properties", href: "/properties" },
                                { name: "About Us", href: "/about" },
                                { name: "Contact", href: "/contact" }
                            ].map((item) => (
                                <li key={item.name}>
                                    <Link href={item.href} className="hover:text-indigo-400 transition-colors inline-block hover:translate-x-1 duration-200">
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6">Properties</h3>
                        <ul className="space-y-4">
                            {["Houses for Sale", "Condos for Rent", "Commercial", "Land", "New Developments"].map((item) => (
                                <li key={item}>
                                    <Link href="/properties" className="hover:text-indigo-400 transition-colors inline-block hover:translate-x-1 duration-200">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6">Contact Us</h3>
                        <ul className="space-y-4 text-slate-400">
                            <li className="flex items-start gap-3">
                                <span className="text-indigo-500 font-semibold">A:</span>
                                Chiang Mai, Thailand
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="text-indigo-500 font-semibold">P:</span>
                                093-274-4601
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="text-indigo-500 font-semibold">E:</span>
                                contact@cmproperty.com
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="text-indigo-500 font-semibold">L:</span>
                                @cmproperty
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-slate-500">
                        © {new Date().getFullYear()} cmproperty.vercel.app. All rights reserved.
                    </p>
                    <div className="flex gap-8 text-sm text-slate-500">
                        <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                        <Link href="#" className="hover:text-white transition-colors">Cookie Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
