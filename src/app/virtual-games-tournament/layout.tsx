import React from 'react';
import './TournamentTheme.css'; 

export default function TournamentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="squid-tournament-wrapper min-h-screen bg-slate-950 text-white font-sans selection:bg-pink-600 selection:text-white">
      <main className="flex min-h-screen flex-col items-center justify-center p-4">
        {children}
      </main>
    </div>
  );
}