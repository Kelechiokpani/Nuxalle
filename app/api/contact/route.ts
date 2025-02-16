import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { firstname, lastname, email, phone, message, subject } = await req.json();
        console.log("Form Data:", firstname, lastname, email, phone, message, subject);

        if (!email || !phone || !firstname || !lastname || !message || !subject) {
            return NextResponse.json(
                { message: "All fields are required." },
                { status: 400 }
            );
        }

        const EMAILJS_SERVICE_ID = process.env.EMAILJS_SERVICE_ID;
        const EMAILJS_TEMPLATE_ID = process.env.EMAILJS_TEMPLATE_ID;
        const EMAILJS_PUBLIC_KEY = process.env.EMAILJS_PUBLIC_KEY;

        if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
            return NextResponse.json(
                { message: "EmailJS environment variables are missing." },
                { status: 500 }
            );
        }

        // EmailJS API request payload
        const emailData = {
            service_id: EMAILJS_SERVICE_ID,
            template_id: EMAILJS_TEMPLATE_ID,
            user_id: EMAILJS_PUBLIC_KEY,
            template_params: {
                firstname,
                lastname,
                email,
                phone,
                subject,
                message,
            },
        };

        // Sending email via EmailJS API
        const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(emailData),
        });

        const data:any = response;
        // const data = await response.json();

        console.log(response, "response....")
        console.log(data, "data....")
        if (!response.ok) {
            return NextResponse.json({ message: data.message || "Failed to send email" }, { status: response.status });
        }

        console.log("Email sent:", data);
        return NextResponse.json({ message: "Successfully scheduled a consultation with us!" }, { status: 200 });
    } catch (error: any) {
        console.error("EmailJS Error:", error);
        return NextResponse.json({ message: error.message || "Internal Server Error" }, { status: 500 });
    }
}
