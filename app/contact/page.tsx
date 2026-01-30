'use client';

import { useState } from 'react';
import { Phone, MessageCircle, Clock, MapPin, CheckCircle, Send, User } from 'lucide-react';
import Image from 'next/image';

export default function ContactPage() {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [imageError, setImageError] = useState(false);

    async function handleSubmit(event: any) {
        event.preventDefault();
        setLoading(true);
        const formData = new FormData(event.target);
        const data = Object.fromEntries(formData);

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            if (res.ok) {
                setSuccess(true);
                (event.target as HTMLFormElement).reset();
            } else {
                alert('เกิดข้อผิดพลาด');
            }
        } catch (error) {
            alert('ส่งข้อมูลไม่สำเร็จ');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 pt-32 pb-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex flex-row items-baseline justify-center gap-3 mb-12">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-black">ติดต่อเรา</h1>
                    <span className="text-xl md:text-2xl font-bold text-black">/ Contact Us</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* --- Left Column --- */}
                    <div className="space-y-6">

                        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
                            <h2 className="text-xl font-bold mb-6 text-black">ข้อมูลการติดต่อ (Contact Info)</h2>

                            <div className="flex flex-col md:flex-row gap-8">
                                <div className="flex-1 space-y-6">
                                    {/* Profile Image */}
                                    <div className="flex items-center gap-4">
                                        <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden relative shadow-sm flex items-center justify-center bg-purple-100 text-purple-600">
                                            {!imageError ? (
                                                <Image
                                                    src="/lek-profile.jpg"  // ✅ แก้ชื่อไฟล์ถูกต้องเป๊ะๆ
                                                    alt="Lek Wanida"
                                                    fill
                                                    className="object-cover"
                                                    onError={() => setImageError(true)}
                                                />
                                            ) : (
                                                <User size={32} />
                                            )}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg text-black">Lek Wanida</h3>
                                            <p className="text-purple-700 font-medium">Professional Agent</p>
                                        </div>
                                    </div>

                                    {/* Contact List */}
                                    <div className="space-y-4">
                                        <div className="flex items-start gap-3">
                                            <div className="p-2 bg-green-100 text-green-700 rounded-lg"><Phone size={20} /></div>
                                            <div>
                                                <p className="font-bold text-black text-sm">เบอร์โทรศัพท์ (Phone)</p>
                                                <a href="tel:0932744601" className="text-gray-800 hover:text-green-700 font-medium">093-274-4601</a>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <div className="p-2 bg-green-100 text-green-600 rounded-lg"><MessageCircle size={20} /></div>
                                            <div>
                                                <p className="font-bold text-black text-sm">ไลน์ไอดี (Line ID)</p>
                                                <a href="https://line.me/ti/p/~@378pooou" target="_blank" className="text-gray-800 hover:text-green-600 font-medium">@378pooou</a>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <div className="p-2 bg-orange-100 text-orange-600 rounded-lg"><Clock size={20} /></div>
                                            <div>
                                                <p className="font-bold text-black text-sm">เวลาทำการ (Office Hours)</p>
                                                <p className="text-gray-800 font-medium">9:00 - 18:00 (Everyday)</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* QR Code Image */}
                                <div className="flex-shrink-0">
                                    <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col items-center text-center shadow-sm w-[180px]">
                                        <div className="w-32 h-32 bg-gray-100 rounded-lg mb-2 relative overflow-hidden">
                                            <Image
                                                src="/line-qr.jpg" // ✅ แก้ชื่อไฟล์ถูกต้องเป๊ะๆ
                                                alt="Line QR Code"
                                                fill
                                                className="object-contain"
                                            />
                                        </div>
                                        <p className="font-bold text-sm text-black">Scan QR Code</p>
                                        <p className="text-xs text-gray-600">to add Line friend</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Map */}
                        <div className="bg-white rounded-2xl shadow-sm p-2 border border-gray-100 h-[250px] overflow-hidden">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3776.4635697666245!2d98.99363631538356!3d18.82363166453629!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30da3a7e90bb6f5d%3A0x98d46c7662c4c340!2z4Liq4Li14LmI4LmB4Lii4LiB4Lij4Lin4Lih4LmC4LiK4LiE!5e0!3m2!1sth!2sth!4v1675234567890!5m2!1sth!2sth"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={true}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                    </div>

                    {/* --- Right Column: Form --- */}
                    <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
                        <div className="mb-6">
                            <h2 className="text-2xl font-extrabold text-black mb-1">ส่งข้อความถึงเรา</h2>
                            <p className="text-gray-600 font-medium">Send us a message</p>
                        </div>

                        {success ? (
                            <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center animate-fade-in">
                                <div className="mx-auto w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                                    <CheckCircle size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-black mb-2">ส่งสำเร็จ!</h3>
                                <p className="text-gray-700">ขอบคุณที่ติดต่อเราครับ</p>
                                <button onClick={() => setSuccess(false)} className="mt-6 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-bold">ส่งข้อความใหม่</button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label className="block text-sm font-bold text-black mb-1">ชื่อ (Name)</label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-black placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                                        placeholder="Your Name"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-bold text-black mb-1">เบอร์โทร (Phone)</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            required
                                            className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-black placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                                            placeholder="08x-xxx-xxxx"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-black mb-1">ไลน์ไอดี (Optional)</label>
                                        <input
                                            type="text"
                                            name="lineId"
                                            className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-black placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                                            placeholder="@lineid"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-black mb-1">ข้อความ (Message)</label>
                                    <textarea
                                        name="message"
                                        required
                                        rows={4}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-black placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none resize-none transition-all"
                                        placeholder="สอบถามข้อมูล..."
                                    ></textarea>
                                </div>
                                <button type="submit" disabled={loading} className="w-full py-3 bg-purple-600 text-white rounded-xl font-bold hover:bg-purple-700 transition-all flex justify-center items-center gap-2 shadow-md">
                                    {loading ? 'กำลังส่ง...' : <><Send size={18} /> Send Message</>}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
