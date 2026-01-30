import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    console.log("🚀 API Contact: Processing request...");

    try {
        const data = await request.json();
        const { name, phone, lineId, message } = data;

        // 1. Prepare Message
        const text = `🔔 *ลูกค้าใหม่ติดต่อมาครับ!* 🔔\n\n👤 *ชื่อ:* ${name}\n📞 *เบอร์โทร:* ${phone}\n💬 *ไลน์:* ${lineId}\n📝 *ข้อความ:* ${message}`;

        // 2. ✅ GOLDEN CREDENTIALS (Verified OK)
        const token = '8227822106:AAGVX4NVIIS9XPqJLpG8e7dDOrrqoU7Q0Qs';
        const chatId = '7996162611';

        // 3. Send to Telegram
        const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chat_id: chatId, text: text, parse_mode: 'Markdown' }),
        });

        const result = await response.json();

        if (!response.ok) {
            console.error("Telegram API Error:", result);
            throw new Error(`Telegram Error: ${result.description}`);
        }

        console.log("✅ Message sent successfully!");
        return NextResponse.json({ success: true });

    } catch (error: any) {
        console.error("❌ API Error:", error.message);
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
