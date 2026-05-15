'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function TournamentEntryPage() {
  const [playerName, setPlayerName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleStart = async (e: React.FormEvent) => {
    e.preventDefault();
    if (playerName.length < 2) {
      setError('Name must be at least 2 characters.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('/api/virtual-games-tournament/session/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ playerName }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to start session');
      }

      // Redirect to the play page, passing the session ID securely in the query
      router.push(`/virtual-games-tournament/play?s=${data.sessionId}`);
    } catch (err: any) {
      setError(err.message);
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md p-8 bg-slate-900/80 backdrop-blur-sm border border-pink-500/30 rounded-xl shadow-2xl shadow-pink-500/10 text-center">
      <h1 className="text-4xl font-bold tracking-widest text-pink-500 mb-2">VIRTUAL</h1>
      <h2 className="text-2xl font-light text-slate-300 mb-8">TOURNAMENT</h2>
      
      <form onSubmit={handleStart} className="flex flex-col gap-4">
        <div>
          <input
            type="text"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            placeholder="ENTER PLAYER NAME"
            disabled={isLoading}
            className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded outline-none focus:border-pink-500 transition-colors text-center text-lg uppercase tracking-wider text-white placeholder:text-slate-500"
            maxLength={24}
            required
          />
        </div>
        
        {error && <p className="text-red-400 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={isLoading || playerName.length < 2}
          className="w-full mt-4 py-4 px-6 bg-pink-600 hover:bg-pink-500 text-white font-bold rounded shadow-lg shadow-pink-600/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-[0.2em]"
        >
          {isLoading ? 'PREPARING...' : 'ENTER THE GAME'}
        </button>
      </form>
    </div>
  );
}