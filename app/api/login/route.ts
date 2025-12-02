
import { NextResponse } from "next/server";

export async function GET() {
    const params = new URLSearchParams({
        client_id: process.env.GITHUB_CLIENT_ID!,
        redirect_uri: process.env.REDIRECT_URI!,
        scope: "read:user",
        allow_signup: "true",
    });

    const url = `https://github.com/login/oauth/authorize?${params.toString()}`;
    return NextResponse.redirect(url);
}
