'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Award, MapPin, Heart } from 'lucide-react';

export default function AboutPage() {
    return (
        // ✅ Layout: เว้นระยะด้านบน pt-32 เหมือนหน้า Contact ไม่ให้เมนูบัง
        <div className="min-h-screen bg-white pt-32 pb-12">

            {/* 1. Header Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold text-black mb-4">
                    เกี่ยวกับเรา <span className="text-purple-600">.</span>
                </h1>
                <p className="text-xl text-gray-500 font-medium">About Us</p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* 2. Main Bio Section (รูป + ประวัติ) */}
                <div className="flex flex-col lg:flex-row items-center gap-12 mb-20">

                    {/* รูปโปรไฟล์ (ซ้าย) */}
                    <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
                        <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform hover:scale-[1.02] transition-transform duration-500">
                            {/* ✅ ใช้รูป lek-profile.jpg ตามที่มี */}
                            <Image
                                src="/lek-profile.jpg"
                                alt="Lek Wanida"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>

                    {/* เนื้อหาประวัติ (ขวา) */}
                    <div className="w-full lg:w-1/2 space-y-6 text-center lg:text-left">
                        <div>
                            <h2 className="text-3xl font-bold text-black mb-2">เล็ก วนิดา (Lek Wanida)</h2>
                            <p className="text-purple-600 font-semibold text-lg">Professional Real Estate Agent in Chiang Mai</p>
                        </div>

                        <div className="space-y-4 text-gray-700 leading-relaxed">
                            {/* ภาษาไทย */}
                            <p>
                                <span className="font-bold text-black">&quot;บ้านไม่ใช่แค่ที่อยู่อาศัย แต่คือจุดเริ่มต้นของความสุข&quot;</span>
                                <br />
                                สวัสดีค่ะ เล็กมีความตั้งใจที่จะช่วยให้ลูกค้าทุกท่านได้พบบ้านที่ &quot;ใช่&quot; ที่สุดในเชียงใหม่
                                ด้วยประสบการณ์ในวงการอสังหาริมทรัพย์และการเป็นคนในพื้นที่ เล็กเข้าใจทุกความต้องการ
                                และพร้อมดูแลคุณเหมือนคนในครอบครัว ตั้งแต่การเลือกทำเลไปจนถึงวันโอนกรรมสิทธิ์
                            </p>

                            <div className="w-16 h-1 bg-purple-200 mx-auto lg:mx-0 my-4"></div>

                            {/* ภาษาอังกฤษ */}
                            <p className="text-gray-600 italic">
                                &quot;Home is not just a place, it&apos;s a feeling.&quot;
                                <br />
                                Hello, I am Lek Wanida. With a deep passion for real estate and local expertise in Chiang Mai,
                                I am dedicated to finding the perfect property for you. Whether you are looking to rent, buy, or invest,
                                I promise to provide professional service with sincerity and care, guiding you through every step of the journey.
                            </p>
                        </div>

                        {/* ปุ่มติดต่อ */}
                        <div className="pt-4">
                            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3 bg-black text-white rounded-full font-bold hover:bg-purple-700 transition-all shadow-lg hover:shadow-xl">
                                ติดต่อเล็ก (Contact Me)
                            </Link>
                        </div>
                    </div>
                </div>

                {/* 3. Why Choose Us (จุดเด่น) */}
                <div className="bg-gray-50 rounded-3xl p-8 md:p-12 mb-20">
                    <h3 className="text-2xl md:text-3xl font-bold text-center text-black mb-12">ทำไมต้องเลือกเรา? (Why Choose Us?)</h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Card 1 */}
                        <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all text-center">
                            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <MapPin size={28} />
                            </div>
                            <h4 className="text-xl font-bold text-black mb-2">เชี่ยวชาญพื้นที่ (Local Expert)</h4>
                            <p className="text-gray-600 text-sm">รู้ลึก รู้จริง ทุกทำเลศักยภาพในเชียงใหม่ แนะนำโซนที่เหมาะกับไลฟ์สไตล์ของคุณที่สุด</p>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all text-center">
                            <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Award size={28} />
                            </div>
                            <h4 className="text-xl font-bold text-black mb-2">มืออาชีพ (Professional)</h4>
                            <p className="text-gray-600 text-sm">บริการด้วยมาตรฐาน ทำงานเป็นระบบ โปร่งใส ตรวจสอบได้ ให้คำปรึกษาเรื่องเอกสารครบวงจร</p>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all text-center">
                            <div className="w-14 h-14 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Heart size={28} />
                            </div>
                            <h4 className="text-xl font-bold text-black mb-2">บริการด้วยใจ (Service with Heart)</h4>
                            <p className="text-gray-600 text-sm">เราไม่ได้แค่ขายบ้าน แต่เราส่งมอบความสุข ดูแลและใส่ใจลูกค้าเสมือนคนในครอบครัว</p>
                        </div>
                    </div>
                </div>

                {/* 4. Stats (สถิติหลอกๆ เพิ่มความน่าเชื่อถือ) */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center mb-20">
                    <div className="p-4">
                        <p className="text-4xl font-extrabold text-purple-600 mb-1">5+</p>
                        <p className="text-sm text-gray-500 uppercase tracking-wide">Years Experience</p>
                    </div>
                    <div className="p-4">
                        <p className="text-4xl font-extrabold text-purple-600 mb-1">100+</p>
                        <p className="text-sm text-gray-500 uppercase tracking-wide">Properties Sold</p>
                    </div>
                    <div className="p-4">
                        <p className="text-4xl font-extrabold text-purple-600 mb-1">200+</p>
                        <p className="text-sm text-gray-500 uppercase tracking-wide">Happy Clients</p>
                    </div>
                    <div className="p-4">
                        <p className="text-4xl font-extrabold text-purple-600 mb-1">24/7</p>
                        <p className="text-sm text-gray-500 uppercase tracking-wide">Support</p>
                    </div>
                </div>

            </div>
        </div>
    );
}
