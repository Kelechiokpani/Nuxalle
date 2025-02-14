import { NextResponse } from "next/server";

type Runtime = "nodejs" | "edge";
export const runtime: Runtime = "edge";

export async function POST(req: Request) {
    try {
        const { firstname, lastname, email, } = await req.json();
        console.log(" Form:", firstname, lastname, email,);

        if (!email || !firstname ||!lastname ) {
            return NextResponse.json(
                { message: "All fields are required." },
                { status: 400 }
            );
        }
        const SENDER_API_KEY = process.env.SENDER_API_KEY;
        const SENDER_GROUP_ID = process.env.SENDER_GROUP_ID;


        const response = await fetch("https://api.sender.net/v2/subscribers", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                Authorization: `Bearer ${SENDER_API_KEY}`,
            },
            body: JSON.stringify({
                email,
                firstname,
                lastname,
                groups: [SENDER_GROUP_ID],
                // custom_fields: { full_name: fullName },
                // group_ids: [SENDER_GROUP_ID],
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            return NextResponse.json({ message: data.message || "Failed to Join Waitlist" }, { status: response.status });
        }
        console.log(data, "data.....completed")
        return NextResponse.json({ message: "Successfully joined the affiliate program !!" }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}
