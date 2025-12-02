"use client";

import { Github } from "lucide-react";
import { signIn } from "next-auth/react";

export default function ProviderButton({
                                           provider,
                                           label,
                                       }: {
    provider: "github";
    label: string;
}) {
    return (
        <button
            onClick={() => signIn(provider)}
            className="flex items-center justify-center gap-3 w-full px-4 py-3 rounded-lg bg-slate-700 hover:bg-slate-600 transition"
        >
            <Github className="w-5 h-5" />
            <span className="font-medium">{label}</span>
        </button>
    );
}
