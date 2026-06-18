import React from 'react';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Pricing() {
  return (
    <div className="bg-[#fafafa] min-h-screen py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="sm:text-center">
          <Link to="/" className="text-sm font-medium text-indigo-600 hover:text-indigo-500 mb-4 inline-block">&larr; Back to home</Link>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl text-center">Simple, transparent pricing</h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto text-center">
            Start for free, upgrade when you need more radar coverage. Complete your Stripe integration to activate paid plans.
          </p>
        </div>

        <div className="mt-16 sm:mt-20 space-y-12 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-x-8">
          {/* Free Plan */}
          <div className="relative p-8 bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col">
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-900">Free</h3>
              <p className="mt-4 flex items-baseline text-gray-900">
                <span className="text-5xl font-extrabold tracking-tight">$0</span>
                <span className="ml-1 text-xl font-semibold">/mo</span>
              </p>
              <p className="mt-6 text-gray-500">Perfect for trying out the radar.</p>
              <ul className="mt-6 space-y-4">
                <li className="flex"><Check className="flex-shrink-0 w-5 h-5 text-emerald-500" /><span className="ml-3 text-gray-500">1 search project</span></li>
                <li className="flex"><Check className="flex-shrink-0 w-5 h-5 text-emerald-500" /><span className="ml-3 text-gray-500">10 leads / month</span></li>
                <li className="flex"><Check className="flex-shrink-0 w-5 h-5 text-emerald-500" /><span className="ml-3 text-gray-500">Manual scans only</span></li>
              </ul>
            </div>
            <Link to="/login" className="mt-8 block w-full bg-black border border-transparent rounded-md py-3 text-sm font-medium text-white text-center hover:bg-gray-800">
              Get Started
            </Link>
          </div>

          {/* Starter Plan */}
          <div className="relative p-8 bg-white border-2 border-black rounded-2xl shadow-sm flex flex-col">
            <div className="absolute top-0 py-1.5 px-4 bg-black rounded-full text-xs font-semibold uppercase tracking-wide text-white transform -translate-y-1/2 left-1/2 -translate-x-1/2">
              Most Popular
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-900">Starter</h3>
              <p className="mt-4 flex items-baseline text-gray-900">
                <span className="text-5xl font-extrabold tracking-tight">€19</span>
                <span className="ml-1 text-xl font-semibold">/mo</span>
              </p>
              <p className="mt-6 text-gray-500">For freelancers and small agencies.</p>
              <ul className="mt-6 space-y-4">
                <li className="flex"><Check className="flex-shrink-0 w-5 h-5 text-emerald-500" /><span className="ml-3 text-gray-500">3 search projects</span></li>
                <li className="flex"><Check className="flex-shrink-0 w-5 h-5 text-emerald-500" /><span className="ml-3 text-gray-500">100 leads / month</span></li>
                <li className="flex"><Check className="flex-shrink-0 w-5 h-5 text-emerald-500" /><span className="ml-3 text-gray-500">Daily email digest</span></li>
                <li className="flex"><Check className="flex-shrink-0 w-5 h-5 text-emerald-500" /><span className="ml-3 text-gray-500">CSV Export</span></li>
              </ul>
            </div>
            <Link to="/login" className="mt-8 block w-full bg-black border border-transparent rounded-md py-3 text-sm font-medium text-white text-center hover:bg-gray-800">
              Subscribe
            </Link>
          </div>

          {/* Pro Plan */}
          <div className="relative p-8 bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col">
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-900">Pro</h3>
              <p className="mt-4 flex items-baseline text-gray-900">
                <span className="text-5xl font-extrabold tracking-tight">€49</span>
                <span className="ml-1 text-xl font-semibold">/mo</span>
              </p>
              <p className="mt-6 text-gray-500">For growing teams and heavy users.</p>
              <ul className="mt-6 space-y-4">
                <li className="flex"><Check className="flex-shrink-0 w-5 h-5 text-emerald-500" /><span className="ml-3 text-gray-500">10 search projects</span></li>
                <li className="flex"><Check className="flex-shrink-0 w-5 h-5 text-emerald-500" /><span className="ml-3 text-gray-500">500 leads / month</span></li>
                <li className="flex"><Check className="flex-shrink-0 w-5 h-5 text-emerald-500" /><span className="ml-3 text-gray-500">Higher scan frequency</span></li>
                <li className="flex"><Check className="flex-shrink-0 w-5 h-5 text-emerald-500" /><span className="ml-3 text-gray-500">Priority AI scoring</span></li>
              </ul>
            </div>
            <Link to="/login" className="mt-8 block w-full bg-gray-50 border border-gray-200 rounded-md py-3 text-sm font-medium text-gray-900 text-center hover:bg-gray-100">
              Subscribe
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
