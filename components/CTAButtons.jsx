'use client';

import { useState } from 'react';
import DashboardCard from './DashboardCard';
import { ArrowLeft, Check } from 'lucide-react';

const trialFeatures = [
  { icon: '⚡', text: 'Full access to all features for 14 days' },
  { icon: '🔒', text: 'No credit card required to start' },
  { icon: '🎯', text: 'Personalized onboarding call included' },
  { icon: '📈', text: 'Real-time analytics dashboard unlocked' },
  { icon: '🤝', text: 'Priority support from day one' },
];

const pricingFeatures = [
  { icon: '💼', text: 'Starter — Free forever, up to 3 projects' },
  { icon: '🚀', text: 'Pro — $12/mo · Unlimited projects & integrations' },
  { icon: '🏢', text: 'Enterprise — Custom pricing · SSO, SLAs & audit logs' },
  { icon: '✅', text: 'All plans include 14-day free trial' },
  { icon: '🔁', text: 'Cancel or downgrade anytime, no fees' },
];

export default function CTAButtons() {
  const [view, setView] = useState('default'); // 'default' | 'trial' | 'pricing'

  const currentData = view === 'trial' ? trialFeatures : pricingFeatures;
  const currentTitle = view === 'trial' ? 'Start Free Trial' : 'View Pricing';
  const currentSubtitle =
    view === 'trial'
      ? "Here's everything included in your free trial:"
      : "Simple, transparent pricing for every stage:";

  return (
    <DashboardCard className="min-h-80 justify-center">
      {view === 'default' ? (
        <div className="text-center">
          <h2 className="text-2xl font-bold text-stone-800 mb-2">Ready to Get Started?</h2>
          <p className="text-stone-400 mb-8">Choose the plan that works best for you</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
            <button
              onClick={() => setView('trial')}
              className="px-8 py-3.5 bg-stone-800 text-white font-bold rounded-xl hover:bg-stone-700 hover:scale-105 transition-all duration-300 w-full sm:w-auto shadow-sm"
            >
              Start Free Trial
            </button>
            <button
              onClick={() => setView('pricing')}
              className="px-8 py-3.5 bg-white text-stone-700 font-bold rounded-xl border border-stone-200 hover:border-stone-400 hover:bg-stone-50 hover:scale-105 transition-all duration-300 w-full sm:w-auto shadow-sm"
            >
              View Pricing
            </button>
          </div>

          <p className="text-stone-400 text-sm">No credit card required · 14-day free trial · Cancel anytime</p>
        </div>
      ) : (
        <div className="flex flex-col h-full">
          {/* Header with back arrow */}
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={() => setView('default')}
              className="flex items-center gap-1.5 text-stone-400 hover:text-stone-700 transition-colors text-sm font-medium group"
            >
              <ArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform" />
              Back
            </button>
            <h3 className="text-base font-bold text-stone-800">{currentTitle}</h3>
          </div>

          <p className="text-stone-500 text-sm mb-5">{currentSubtitle}</p>

          {/* Feature list */}
          <ul className="space-y-3 flex-1 overflow-y-auto pr-2">
            {currentData.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-base leading-tight mt-0.5">{item.icon}</span>
                <span className="text-stone-600 text-sm leading-snug">{item.text}</span>
              </li>
            ))}
          </ul>

          {/* CTA at bottom */}
          <button
            className="mt-5 w-full py-3 bg-stone-800 text-white font-semibold rounded-xl hover:bg-stone-700 transition-all duration-300 text-sm"
            onClick={() => setView('default')}
          >
            {view === 'trial' ? 'Start for Free →' : 'See All Plans →'}
          </button>
        </div>
      )}
    </DashboardCard>
  );
}
