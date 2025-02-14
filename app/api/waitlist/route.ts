import { NextResponse } from "next/server";

type Runtime = "nodejs" | "edge";
export const runtime: Runtime = "edge";

export async function POST(req: Request) {
    try {
        const { email } = await req.json();

        if (!email) {
            return NextResponse.json({ message: "Email is required" }, { status: 400 });
        }

        const MAILERLITE_WAITLIST_API_KEY = process.env.MAILERLITE_WAITLIST_API_KEY;
        const MAILERLITE_WAITLIST_GROUP_ID = process.env.MAILERLITE_WAITLIST_GROUP_ID;

        const response = await fetch("https://connect.mailerlite.com/api/subscribers", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${MAILERLITE_WAITLIST_API_KEY}`,
            },
            body: JSON.stringify({
                email,
                groups: [MAILERLITE_WAITLIST_GROUP_ID],
                status: "active",
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            return NextResponse.json({ message: data.message || "Failed to Join Waitlist" }, { status: response.status });
        }

        return NextResponse.json({ message: "Thank you for joining our waitlist! You're now at the forefront of innovation!!" }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}
