"use client" // Trigger update


import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Loader2, Send } from "lucide-react"

export function ContactSection() {
    const [isLoading, setIsLoading] = useState(false)
    const [isSubmitted, setIsSubmitted] = useState(false)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setIsLoading(true)

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000))

        setIsLoading(false)
        setIsSubmitted(true)
    }

    return (
        <section className="py-16 md:py-24 bg-gradient-to-b from-white to-indigo-50/30 w-full" id="contact">
            <div className="container mx-auto px-4 max-w-5xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-900 to-purple-800 bg-clip-text text-transparent mb-4">
                        สนใจสอบถามข้อมูลเพิ่มเติม
                    </h2>
                    <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
                        กรอกข้อมูลด้านล่างเพื่อให้เจ้าหน้าที่ติดต่อกลับ หรือโทรหาเราได้ทันที เราพร้อมให้คำปรึกษาฟรีทุกขั้นตอน
                    </p>
                </div>

                <div className="bg-white rounded-3xl shadow-xl shadow-indigo-100/50 overflow-hidden border border-slate-100 p-8 md:p-10">
                    {isSubmitted ? (
                        <div className="text-center py-12">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Send className="w-10 h-10 text-green-600" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-800 mb-2">ส่งข้อมูลเรียบร้อยแล้ว</h3>
                            <p className="text-slate-500 mb-8">
                                เจ้าหน้าที่จะติดต่อกลับหาท่านโดยเร็วที่สุด ขอบคุณที่ให้ความสนใจ
                            </p>
                            <Button variant="outline" onClick={() => setIsSubmitted(false)}>
                                ส่งข้อความใหม่
                            </Button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-semibold text-slate-700">ชื่อ-นามสกุล</label>
                                    <Input
                                        id="name"
                                        placeholder="ระบุชื่อของคุณ"
                                        required
                                        className="h-12 bg-slate-50 border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/20"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="phone" className="text-sm font-semibold text-slate-700">เบอร์โทรศัพท์</label>
                                    <Input
                                        id="phone"
                                        type="tel"
                                        placeholder="08X-XXX-XXXX"
                                        required
                                        className="h-12 bg-slate-50 border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/20"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-semibold text-slate-700">ข้อความเพิ่มเติม (ถ้ามี)</label>
                                <Textarea
                                    id="message"
                                    placeholder="เช่น สนใจบ้านเช่าโซนรอบเมือง..."
                                    className="min-h-[120px] bg-slate-50 border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/20 resize-none"
                                />
                            </div>

                            <Button
                                type="submit"
                                disabled={isLoading}
                                className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg shadow-indigo-200"
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                        กำลังส่งข้อมูล...
                                    </>
                                ) : (
                                    "ส่งข้อมูลติดต่อ"
                                )}
                            </Button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    )
}
