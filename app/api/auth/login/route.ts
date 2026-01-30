import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
    try {
        const { password } = await req.json()
        const adminPassword = process.env.ADMIN_PASSWORD

        if (password === adminPassword) {
            const response = NextResponse.json({ success: true }, { status: 200 })

            // Set HttpOnly cookie
            response.cookies.set("admin_session", "true", {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                path: "/",
                maxAge: 60 * 60 * 24 * 7, // 1 week
            })

            return response
        } else {
            return NextResponse.json(
                { success: false, message: "Invalid password" },
                { status: 401 }
            )
        }
    } catch (error) {
        return NextResponse.json(
            { success: false, message: "Server error" },
            { status: 500 }
        )
    }
}
