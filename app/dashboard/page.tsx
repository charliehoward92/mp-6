
export default function Dashboard({ searchParams }: { searchParams: { name?: string; avatar?: string; profile?: string } }) {
    const { name, avatar, profile } = searchParams;

    return (
        <div className="max-w-2xl mx-auto bg-slate-800/60 border border-slate-700 rounded-2xl p-8">
            <div className="flex items-center gap-4">
                <img src={avatar || "/no-avatar.png"} alt={name} className="w-20 h-20 rounded-full object-cover" />
                <div>
                    <h2 className="text-2xl font-semibold">{name || "Unknown User"}</h2>
                    {profile && (
                        <a href={profile} target="_blank" rel="noreferrer" className="text-sm text-sky-400">
                            View GitHub profile
                        </a>
                    )}
                </div>
            </div>

            <div className="mt-6">
                <p className="text-slate-300">Signed in successfully — this is a minimal profile card.</p>
                <div className="mt-4 flex gap-3">
                    <a href="/" className="px-4 py-2 bg-slate-700 rounded hover:bg-slate-600">Back</a>
                    <a href="/api/login" className="px-4 py-2 bg-green-600 rounded hover:bg-green-500">Sign in as different user</a>
                </div>
            </div>
        </div>
    );
}
