'use client';
import React, { useState } from 'react';
import { Copy, Mail, Badge, Loader2 } from 'lucide-react';

// 1. Set your Google Apps Script Web App URL here:
const GOOGLE_SHEET_WEBAPP_URL =
  'https://script.google.com/macros/s/AKfycbyX_U5_iLL7KNpSMb6bc5cfQs8IgpXOiYGP-FIu0Djl7lb5EYQ7xnRkqepcq1FLj8Bi/exec';

export function HomeSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || loading) return;

    setClicked(true);
    setTimeout(() => setClicked(false), 200);
    setLoading(true);

    try {
      await fetch(GOOGLE_SHEET_WEBAPP_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      setSubmitted(true);
      setEmail('');
    } catch (err) {
      alert('There was an error submitting your email.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      id="home"
      className="relative min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center bg-black text-white overflow-hidden"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-violet-900/30 via-black to-black" />

      {/* Navbar is in Header component, so this part is not needed here. But for standalone, it's here. I'll remove it in integration. */}
      {/* 
      <header className="w-full max-w-7xl mx-auto flex justify-between items-center px-6 py-4 relative z-10">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-violet-600 rounded-md"></div>
          <h1 className="font-bold text-lg">Nexacrft</h1>
        </div>
      </header> 
      */}
      
      {/* Content */}
      <main className="relative z-10 text-center px-6 mt-10">
        {/* Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-black/40 border border-gray-700 text-sm mb-6">
          <span>🚀 Built in India</span>
        </div>

        {/* Headings */}
        <h1 className="text-4xl sm:text-6xl font-semibold tracking-tighter mb-4">
          We’re building{' '}
          <span className="text-violet-500">something exciting</span>
        </h1>
        <h2 className="text-2xl sm:text-4xl font-semibold text-gray-300 mb-6">
          A React + Tailwind Component Library launching on <br />
          <span className="text-white">27th August</span>
        </h2>

        {/* Description */}
        <p className="text-gray-400 max-w-2xl mx-auto mb-10">
          Clean, production-ready, responsive UI component code. <br />
          Crafted in India 🇮🇳 for modern React developers using TailwindCSS.
        </p>

        {/* Email form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto"
        >
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-4 py-3 rounded-xl bg-black/50 border border-gray-700 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 outline-none text-sm w-full"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className={`px-6 py-3 rounded-xl text-sm font-medium bg-violet-600 hover:bg-violet-700 transition active:scale-95 ${
              clicked ? 'scale-95' : ''
            } ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {loading ? (
              <Loader2 className="animate-spin w-4 h-4 mx-auto" />
            ) : submitted ? (
              'Subscribed ✅'
            ) : (
              'Notify Me'
            )}
          </button>
        </form>
      </main>
    </div>
  );
}
