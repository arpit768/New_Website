'use client';

import { motion } from 'motion/react';
import DestinationCard from '@/components/DestinationCard';

export default function DestinationsPage() {
  const destinations = [
    { title: "Kathmandu Valley", location: "Bagmati Province", imageUrl: "https://picsum.photos/seed/kathmandu/600/800" },
    { title: "Pokhara", location: "Gandaki Province", imageUrl: "https://picsum.photos/seed/pokhara/600/800" },
    { title: "Chitwan National Park", location: "Bagmati Province", imageUrl: "https://picsum.photos/seed/chitwan/600/800" },
    { title: "Everest Base Camp", location: "Solukhumbu", imageUrl: "https://picsum.photos/seed/everest/600/800" },
    { title: "Annapurna Region", location: "Gandaki Province", imageUrl: "https://picsum.photos/seed/annapurna/600/800" },
    { title: "Lumbini", location: "Lumbini Province", imageUrl: "https://picsum.photos/seed/lumbini/600/800" },
    { title: "Mustang", location: "Gandaki Province", imageUrl: "https://picsum.photos/seed/mustang/600/800" },
    { title: "Langtang Valley", location: "Bagmati Province", imageUrl: "https://picsum.photos/seed/langtang/600/800" },
  ];

  return (
    <div className="min-h-screen bg-white pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">Explore Nepal</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            From the majestic peaks of the Himalayas to the lush jungles of the Terai, discover the unparalleled beauty of Nepal.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest, index) => (
            <DestinationCard 
              key={dest.title}
              title={dest.title} 
              location={dest.location} 
              imageUrl={dest.imageUrl} 
              delay={index * 0.1} 
            />
          ))}
        </div>
      </div>
    </div>
  );
}
