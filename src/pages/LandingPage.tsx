import React from 'react';
import { Link } from 'react-router-dom';
import { Radar, ArrowRight, CheckCircle2, Zap, Target, Search } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Radar className="w-6 h-6" />
            <span className="font-semibold tracking-tight text-lg">SignalScout</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/pricing" className="text-sm font-medium text-gray-600 hover:text-black">Pricing</Link>
            <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-black">Sign in</Link>
            <Link to="/login" className="text-sm font-medium bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="py-24 sm:py-32 flex flex-col items-center text-center px-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-50 border border-gray-100 text-sm font-medium mb-8">
            <Zap className="w-4 h-4 text-amber-500" />
            Spot buying intent before your competitors do
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-gray-900 max-w-4xl mb-6">
            Find people who are already looking for what you sell.
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mb-10">
            SignalScout monitors public conversations and uses AI to find high-intent B2B leads for agencies, consultants, and freelancers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/login" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-black text-white font-medium hover:bg-gray-800 transition-colors text-lg">
              Start finding leads <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/pricing" className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-white text-black border border-gray-200 font-medium hover:bg-gray-50 transition-colors text-lg">
              View pricing
            </Link>
          </div>
        </section>

        {/* How it works */}
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight">How SignalScout works</h2>
              <p className="text-gray-600 mt-4 max-w-2xl mx-auto">Set up your radar once, and get a daily stream of qualified opportunities straight to your inbox.</p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: '1', title: 'Describe your service', desc: 'Tell the AI what you sell and who you help.' },
                { step: '2', title: 'We monitor sources', desc: 'SignalScout scans Reddit, Hacker News & more.' },
                { step: '3', title: 'AI scores intent', desc: 'Our engine filters out noise and finds true intent.' },
                { step: '4', title: 'You get leads', desc: 'Receive qualified leads categorized by urgency.' }
              ].map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm relative pt-12">
                  <span className="absolute top-6 left-6 w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-bold text-sm">
                    {item.step}
                  </span>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <Radar className="w-5 h-5 text-gray-400" />
            <span className="font-medium text-gray-600">SignalScout</span>
          </div>
          <p className="text-sm text-gray-500">© 2026 SignalScout MVP. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
