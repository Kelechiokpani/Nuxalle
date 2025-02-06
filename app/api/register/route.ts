import axios from "axios";
import { NextRequest } from "next/server";

type Runtime = "nodejs" | "edge";
export const runtime: Runtime = "edge";

export async function POST(request: NextRequest) {

    const body = await request.json();
    console.log("Received body:", body);

    try {
        const response = await axios.post(
            "https://nuxalle-backend.onrender.com/api/v1/affiliate/register/",
            body,
            {
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );
        return new Response(JSON.stringify(response.data), {
            status: response.status,
        });
    } catch {
        return new Response(JSON.stringify({ message: "An error occurred" }), {
            status: 500,
        });
    }
}