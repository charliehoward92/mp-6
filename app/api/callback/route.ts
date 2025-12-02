
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    const url = new URL(req.url);
    const code = url.searchParams.get("code");

    if (!code) return NextResponse.redirect("/?error=no_code");


    const tokenRes = await fetch("https://github.com/login/oauth/access_token", {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
            client_id: process.env.GITHUB_CLIENT_ID,
            client_secret: process.env.GITHUB_CLIENT_SECRET,
            code,
            redirect_uri: process.env.REDIRECT_URI,
        }),
    });

    const tokenData = await tokenRes.json();
    const accessToken = tokenData.access_token;

    if (!accessToken) return NextResponse.redirect("/?error=no_token");


    const userRes = await fetch("https://api.github.com/user", {
        headers: { Authorization: `Bearer ${accessToken}`, Accept: "application/vnd.github+json" },
    });
    const user = await userRes.json();

    // Build a URL for client dashboard and encode minimal info safely
    const clientUrl = new URL(`${process.env.NEXT_PUBLIC_APP_ORIGIN}/dashboard`);
    if (user.login) clientUrl.searchParams.set("name", user.login);
    if (user.avatar_url) clientUrl.searchParams.set("avatar", user.avatar_url);
    if (user.html_url) clientUrl.searchParams.set("profile", user.html_url);

    return NextResponse.redirect(clientUrl.toString());
}
