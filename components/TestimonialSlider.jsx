'use client';

import { useState, useEffect } from 'react';
import { Star } from 'lucide-react';
import DashboardCard from './DashboardCard';

const testimonials = [
  { id: 1, name: 'Sarah Johnson', title: 'Product Manager', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', quote: 'This platform has completely transformed how our team works. The automation features alone have saved us countless hours.', rating: 5 },
  { id: 2, name: 'Michael Chen', title: 'CTO', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', quote: 'Exceptional support and attention to detail. Our company has experienced a 40% increase in productivity.', rating: 5 },
  { id: 3, name: 'Emily Rodriguez', title: 'Entrepreneur', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', quote: 'Outstanding value for money. The intuitive interface makes it easy for our entire team to collaborate without training.', rating: 5 },
];

export default function TestimonialSlider() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const goToTestimonial = (index) => {
    setCurrent(index);
    setIsAutoPlay(false);
  };

  const currentTestimonial = testimonials[current];

  return (
    <DashboardCard>
      <h2 className="text-lg font-bold text-stone-800 mb-3 text-center flex-shrink-0">
        What Our Users Say
      </h2>

      <div className="bg-stone-50 rounded-xl p-4 md:p-5 mb-4 border border-stone-100 flex-1 flex flex-col justify-center min-h-[160px]">
        <p className="text-stone-600 text-sm md:text-base leading-relaxed mb-4 italic text-center px-2">
          &quot;{currentTestimonial.quote}&quot;
        </p>
        <div className="flex items-center justify-center gap-3">
          <img
            src={currentTestimonial.avatar}
            alt={currentTestimonial.name}
            className="w-10 h-10 rounded-full object-cover border-2 border-stone-200 flex-shrink-0"
          />
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-0.5 mb-0.5">
              {[...Array(currentTestimonial.rating)].map((_, i) => (
                <Star key={i} size={12} className="fill-amber-400 text-amber-400 flex-shrink-0" />
              ))}
            </div>
            <p className="font-semibold text-stone-800 text-sm leading-tight">{currentTestimonial.name}</p>
            <p className="text-stone-400 text-xs">{currentTestimonial.title}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-3 flex-shrink-0 mt-auto">
        <div className="flex gap-1.5 justify-center">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToTestimonial(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === current ? 'w-6 bg-stone-700' : 'w-1.5 bg-stone-300 hover:bg-stone-400'
              }`}
            />
          ))}
        </div>
        
        <button
          onClick={() => setIsAutoPlay(!isAutoPlay)}
          className="px-3 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 transition-colors text-stone-500 text-[10px] uppercase font-bold tracking-wider border border-stone-200"
        >
          {isAutoPlay ? 'Pause' : 'Resume'}
        </button>
      </div>
    </DashboardCard>
  );
}
