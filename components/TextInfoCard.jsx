'use client';

import { useState } from 'react';
import DashboardCard from './DashboardCard';
import { ArrowLeft } from 'lucide-react';

const detailedContent = [
  { heading: 'Speed', body: 'Every interaction is optimized for sub-100ms response times using edge computing, intelligent caching, and a globally distributed CDN.' },
  { heading: 'Simplicity', body: 'A clean, intuitive interface means your team spends time doing work, not learning tools. Onboarding takes minutes, not days.' },
  { heading: 'Scale', body: 'Whether you are a solo creator or an enterprise team of thousands, the architecture grows with you. No lock-in, no surprise bills.' },
  { heading: 'Integrations', body: 'Native connections with Figma, Notion, GitHub, Slack, and more — so your workflow stays uninterrupted.' },
  { heading: 'Security', body: 'SOC 2 Type II certified, GDPR compliant, end-to-end encryption at rest and in transit.' },
  { heading: 'Support', body: 'Dedicated success team available 24/7 via chat, email, or call. Average first-response time under 2 minutes.' },
];

export default function TextInfoCard() {
  const [expanded, setExpanded] = useState(false);

  return (
    /* overflow-hidden ensures the card never grows beyond the grid cell */
    <DashboardCard className="overflow-hidden">
      {!expanded ? (
        /* ── Default view ── */
        <div className="flex flex-col h-full">
          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-3">
              Platform
            </p>
            <h2 className="text-2xl font-bold text-stone-800 mb-2 leading-snug">
              Discover Innovation
            </h2>
            <p className="text-sm font-semibold text-amber-600 mb-4">
              Transform Your Ideas Into Reality
            </p>
            <p className="text-sm text-stone-500 leading-relaxed">
              Experience the power of cutting-edge technology combined with intuitive design.
              Our platform empowers creators, developers, and businesses to achieve more with less effort.
            </p>
          </div>
          <button
            onClick={() => setExpanded(true)}
            className="mt-5 w-full py-3 bg-stone-800 text-white text-sm font-semibold rounded-xl hover:bg-stone-700 hover:scale-[1.02] active:scale-100 transition-all duration-200 flex-shrink-0"
          >
            Learn More
          </button>
        </div>
      ) : (
        /* ── Expanded view — same card height, content scrolls inside ── */
        <div className="flex flex-col h-full">
          {/* Fixed header row */}
          <div className="flex items-center gap-2 mb-4 flex-shrink-0">
            <button
              onClick={() => setExpanded(false)}
              className="flex items-center gap-1 text-stone-400 hover:text-stone-700 transition-colors group"
            >
              <ArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform" />
              <span className="text-xs font-medium">Back</span>
            </button>
            <span className="text-stone-300">·</span>
            <h3 className="text-sm font-bold text-stone-700">Platform Overview</h3>
          </div>

          {/* Scrollable content — overflow-y-auto keeps it inside the card */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-1">
            {detailedContent.map((item, i) => (
              <div key={i}>
                <p className="text-xs font-bold text-stone-700 mb-1">{item.heading}</p>
                <p className="text-xs text-stone-500 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </DashboardCard>
  );
}
