'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { Search, MapPin, Calendar, Users } from 'lucide-react';
import DestinationCard from '@/components/DestinationCard';
import TourCard from '@/components/TourCard';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://picsum.photos/seed/nepalhero/1920/1080"
            alt="Beautiful landscape of Nepal"
            fill
            className="object-cover"
            priority
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 drop-shadow-lg"
          >
            Discover the Magic of <br className="hidden md:block" />
            <span className="text-teal-400 italic">Nepal</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-200 mb-12 max-w-2xl mx-auto drop-shadow"
          >
            Explore the world&apos;s most breathtaking destinations with our expertly curated travel experiences in the Himalayas.
          </motion.p>

          {/* Search Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white p-2 md:p-4 rounded-3xl md:rounded-full shadow-2xl max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-4"
          >
            <div className="flex-1 flex items-center px-4 py-2 md:border-r border-slate-200 w-full">
              <MapPin className="text-teal-600 w-5 h-5 mr-3 shrink-0" />
              <input type="text" placeholder="Where to?" className="w-full focus:outline-none text-slate-700 bg-transparent" />
            </div>
            <div className="flex-1 flex items-center px-4 py-2 md:border-r border-slate-200 w-full">
              <Calendar className="text-teal-600 w-5 h-5 mr-3 shrink-0" />
              <input type="text" placeholder="When?" className="w-full focus:outline-none text-slate-700 bg-transparent" />
            </div>
            <div className="flex-1 flex items-center px-4 py-2 w-full">
              <Users className="text-teal-600 w-5 h-5 mr-3 shrink-0" />
              <input type="text" placeholder="Guests" className="w-full focus:outline-none text-slate-700 bg-transparent" />
            </div>
            <button className="bg-teal-600 hover:bg-teal-700 text-white p-4 rounded-full w-full md:w-auto flex items-center justify-center transition-colors">
              <Search className="w-5 h-5" />
              <span className="md:hidden ml-2 font-medium">Search</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">Popular Destinations</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">From pristine lakes to historic cities, explore our most loved locations across Nepal.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <DestinationCard title="Kathmandu" location="Bagmati" imageUrl="https://picsum.photos/seed/kathmandu/600/800" delay={0.1} />
            <DestinationCard title="Pokhara" location="Gandaki" imageUrl="https://picsum.photos/seed/pokhara/600/800" delay={0.2} />
            <DestinationCard title="Chitwan" location="Bagmati" imageUrl="https://picsum.photos/seed/chitwan/600/800" delay={0.3} />
            <DestinationCard title="Everest Region" location="Solukhumbu" imageUrl="https://picsum.photos/seed/everest/600/800" delay={0.4} />
          </div>
          
          <div className="mt-12 text-center">
            <Link href="/destinations" className="inline-flex items-center justify-center px-8 py-3 border border-slate-300 rounded-full text-slate-700 hover:bg-slate-50 transition-colors font-medium">
              Explore All Destinations
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Tours */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">Trending Tours</h2>
              <p className="text-slate-600 max-w-2xl">Handpicked itineraries designed for the ultimate travel experience in Nepal.</p>
            </div>
            <Link href="/tours" className="hidden md:inline-flex text-teal-600 font-medium hover:text-teal-700 items-center">
              View all tours <span className="ml-1">&rarr;</span>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TourCard 
              title="Everest Base Camp Trek" 
              duration="14 Days" 
              rating={4.9} 
              reviews={320} 
              price={1499} 
              imageUrl="https://picsum.photos/seed/ebc/800/600" 
              route={["Kathmandu", "Lukla", "Namche", "EBC", "Lukla", "Kathmandu"]}
              delay={0.1} 
            />
            <TourCard 
              title="Annapurna Circuit" 
              duration="16 Days" 
              rating={4.8} 
              reviews={245} 
              price={1299} 
              imageUrl="https://picsum.photos/seed/act/800/600" 
              route={["Kathmandu", "Besisahar", "Manang", "Thorong La", "Pokhara"]}
              delay={0.2} 
            />
            <TourCard 
              title="Chitwan Jungle Safari" 
              duration="3 Days" 
              rating={4.8} 
              reviews={189} 
              price={350} 
              imageUrl="https://picsum.photos/seed/chitwan_safari/800/600" 
              route={["Kathmandu", "Chitwan", "Jungle Safari", "Kathmandu"]}
              delay={0.3} 
            />
          </div>
          <div className="mt-10 text-center md:hidden">
            <Link href="/tours" className="inline-flex text-teal-600 font-medium hover:text-teal-700 items-center">
              View all tours <span className="ml-1">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
