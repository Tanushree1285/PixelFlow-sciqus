'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import DashboardCard from './DashboardCard';

const cards = [
  { id: 1, title: 'Lightning Fast', description: 'Experience blazingly fast performance with our optimized infrastructure and global CDN.', icon: '⚡' },
  { id: 2, title: 'Highly Secure', description: 'Enterprise-grade security with end-to-end encryption and 24/7 monitoring.', icon: '🔒' },
  { id: 3, title: 'Fully Scalable', description: 'Grow your business without worrying about technical limitations or downtime.', icon: '📈' },
  { id: 4, title: 'Always Reliable', description: '99.99% uptime guarantee with dedicated 24/7 support and instant failover.', icon: '✅' },
  { id: 5, title: 'Easy to Use', description: 'Intuitive interface designed for users of all skill levels with comprehensive docs.', icon: '🎯' },
];

export default function SliderCarousel() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % cards.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + cards.length) % cards.length);

  const currentCard = cards[current];

  return (
    <DashboardCard className="flex-col justify-between">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-stone-800">Why Choose Us</h3>
        <div className="flex gap-1">
          <button
            onClick={prevSlide}
            className="p-2 hover:bg-stone-100 rounded-lg transition-colors text-stone-400 hover:text-stone-700"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={nextSlide}
            className="p-2 hover:bg-stone-100 rounded-lg transition-colors text-stone-400 hover:text-stone-700"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center min-h-52">
        <div className="bg-stone-50 rounded-xl p-8 border border-stone-100 text-center transition-all duration-500">
          <div className="text-5xl mb-4">{currentCard.icon}</div>
          <h4 className="text-2xl font-bold text-stone-800 mb-3">{currentCard.title}</h4>
          <p className="text-stone-500 leading-relaxed">{currentCard.description}</p>
        </div>
      </div>

      <div className="flex gap-2 justify-center mt-6">
        {cards.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === current ? 'w-6 bg-stone-700' : 'w-1.5 bg-stone-300 hover:bg-stone-400'
            }`}
          />
        ))}
      </div>
    </DashboardCard>
  );
}
