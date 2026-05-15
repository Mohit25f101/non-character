'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';

function PlayContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('s');
  
  if (!sessionId) {
    return (
      <div className="text-center">
        <h2 className="text-xl text-red-400 mb-4">Error: No active session.</h2>
        <a href="/virtual-games-tournament" className="text-pink-500 hover:underline">Return to Start</a>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <div className="text-slate-400 mb-4">Session Active: {sessionId}</div>
      <h1 className="text-3xl text-pink-500 font-bold animate-pulse">TOURNAMENT SHELL MOUNTS HERE</h1>
    </div>
  );
}

export default function PlayPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PlayContent />
    </Suspense>
  );
}