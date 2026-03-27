'use client';

import { motion } from 'motion/react';
import TourCard from '@/components/TourCard';

export default function ToursPage() {
  const tours = [
    { 
      title: "Everest Base Camp Trek", 
      duration: "14 Days", 
      rating: 4.9, 
      reviews: 320, 
      price: 1499, 
      imageUrl: "https://picsum.photos/seed/ebc/800/600",
      route: ["Kathmandu", "Lukla", "Namche", "Dingboche", "EBC", "Kala Patthar", "Lukla", "Kathmandu"]
    },
    { 
      title: "Annapurna Circuit Trek", 
      duration: "16 Days", 
      rating: 4.8, 
      reviews: 245, 
      price: 1299, 
      imageUrl: "https://picsum.photos/seed/act/800/600",
      route: ["Kathmandu", "Besisahar", "Manang", "Thorong La", "Muktinath", "Pokhara", "Kathmandu"]
    },
    { 
      title: "Kathmandu Valley Cultural Tour", 
      duration: "4 Days", 
      rating: 4.7, 
      reviews: 156, 
      price: 450, 
      imageUrl: "https://picsum.photos/seed/ktm/800/600",
      route: ["Swayambhunath", "Patan", "Bhaktapur", "Pashupatinath", "Boudhanath"]
    },
    { 
      title: "Chitwan Jungle Safari", 
      duration: "3 Days", 
      rating: 4.8, 
      reviews: 189, 
      price: 350, 
      imageUrl: "https://picsum.photos/seed/chitwan_safari/800/600",
      route: ["Kathmandu", "Chitwan", "Jungle Walk", "Jeep Safari", "Kathmandu"]
    },
    { 
      title: "Pokhara Leisure & Adventure", 
      duration: "5 Days", 
      rating: 4.9, 
      reviews: 210, 
      price: 550, 
      imageUrl: "https://picsum.photos/seed/pokhara_tour/800/600",
      route: ["Kathmandu", "Pokhara", "Sarangkot", "Phewa Lake", "Peace Pagoda", "Kathmandu"]
    },
    { 
      title: "Lumbini Pilgrimage Tour", 
      duration: "3 Days", 
      rating: 4.6, 
      reviews: 98, 
      price: 300, 
      imageUrl: "https://picsum.photos/seed/lumbini_tour/800/600",
      route: ["Kathmandu", "Bhairahawa", "Maya Devi Temple", "Monastic Zones", "Kathmandu"]
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">Nepal Tour Packages</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Carefully crafted itineraries that combine must-see sights with hidden gems and authentic local experiences across Nepal.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour, index) => (
            <TourCard 
              key={tour.title}
              {...tour}
              delay={index * 0.1} 
            />
          ))}
        </div>
      </div>
    </div>
  );
}
