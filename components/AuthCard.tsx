
import ProviderButton from "./ProviderButton";

export default function AuthCard() {
    return (
        <div className="w-full max-w-md bg-slate-800/60 border border-slate-700 rounded-2xl p-8 backdrop-blur">
            <h1 className="text-2xl font-semibold mb-1">MP-6 OAuth</h1>
            <p className="text-sm text-slate-400 mb-6">
                Sign in with your GitHub account to view a minimal profile card. No database required.
            </p>

            <div className="space-y-3">
                <ProviderButton provider="github" label="Sign in with GitHub" />
            </div>

            <p className="mt-6 text-xs text-slate-500">
                This app uses server-side OAuth exchange — your client secret stays on the server.
            </p>
        </div>
    );
}
