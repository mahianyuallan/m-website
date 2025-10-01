'use client';
import { useEffect, useState } from 'react';

export default function AgeGate() {
  const [ok, setOk] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('mizizi_age_ok');
    if (saved === '1') setOk(true);
  }, []);

  function enter() {
    localStorage.setItem('mizizi_age_ok', '1');
    setOk(true);
  }
  function leave() {
    // send them somewhere safe
    window.location.href = 'https://www.google.com';
  }

  if (ok) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/95">
      <div className="max-w-xl p-8 text-center rounded-md shadow-lg">
        <h2 className="text-2xl font-bold">Are you 18 or older?</h2>
        <p className="mt-3">Mizizi is for legal age drinking only. Please confirm to enter.</p>
        <div className="mt-6 flex gap-4 justify-center">
          <button onClick={enter} className="px-6 py-2 rounded bg-mizizi-500 text-white">Yes — Enter</button>
          <button onClick={leave} className="px-6 py-2 rounded border">No — Leave</button>
        </div>
      </div>
    </div>
  );
}
