
import { Github } from "lucide-react";

export default function ProviderButton({
                                           provider,
                                           label,
                                       }: {
    provider: "github";
    label: string;
}) {
    return (
        <a
            href="/api/login"
            className="flex items-center justify-center gap-3 w-full px-4 py-3 rounded-lg bg-slate-700 hover:bg-slate-600 transition"
        >
            <Github className="w-5 h-5" />
            <span className="font-medium">{label}</span>
        </a>
    );
}
