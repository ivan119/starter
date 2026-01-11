import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
    const [health, setHealth] = useState<{ status: string; message: string } | null>(null);

    useEffect(() => {
        axios.get('/api/health')
            .then(res => setHealth(res.data))
            .catch(err => console.error('Failed to fetch health check:', err));
    }, []);

    return (
        <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4">
            <header className="text-center space-y-4">
                <h1 className="text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                    Antigravity Starter
                </h1>
                <p className="text-slate-400 text-lg">
                    React + Tailwind + Redux + TypeScript + Node.js + PostgreSQL
                </p>
            </header>

            <main className="mt-12 w-full max-w-md">
                <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl">
                    <h2 className="text-xl font-semibold mb-4 border-b border-slate-700 pb-2"> Backend Status</h2>
                    {health ? (
                        <div className="space-y-2">
                            <p className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                <span className="text-slate-300">Status:</span> {health.status}
                            </p>
                            <p className="text-slate-400 text-sm">
                                {health.message}
                            </p>
                        </div>
                    ) : (
                        <p className="text-slate-500 animate-pulse">Waiting for backend connection...</p>
                    )}
                </div>
            </main>

            <footer className="mt-16 text-slate-500 text-sm">
                Built with Antigravity
            </footer>
        </div>
    );
}

export default App;
