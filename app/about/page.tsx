'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { Globe, Shield, Heart, Users } from 'lucide-react';

export default function AboutPage() {
  const values = [
    { icon: Globe, title: "Global Reach", desc: "Access to exclusive destinations and experiences worldwide." },
    { icon: Shield, title: "Safe Travels", desc: "Your safety and security are our top priorities on every trip." },
    { icon: Heart, title: "Passionate Experts", desc: "Our team lives and breathes travel, bringing you the best insights." },
    { icon: Users, title: "Community", desc: "Join a global community of like-minded explorers and adventurers." },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="relative h-[60vh] flex items-center justify-center">
        <Image
          src="https://picsum.photos/seed/about/1920/1080"
          alt="About us"
          fill
          className="object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif font-bold text-white mb-4"
          >
            Our Story
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-200 max-w-2xl mx-auto"
          >
            We believe that travel has the power to transform, inspire, and connect us all.
          </motion.p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">Redefining the Way You Travel</h2>
            <p className="text-slate-600 mb-4 leading-relaxed">
              Founded in 2010, Wanderlust Travels started with a simple idea: to make authentic, immersive travel experiences accessible to everyone. We didn&apos;t just want to show people the world; we wanted them to experience it deeply.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Today, we are a team of dedicated travel experts, local guides, and passionate explorers. We meticulously craft every itinerary to ensure you get the perfect balance of iconic sights and off-the-beaten-path discoveries.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
          >
            <Image
              src="https://picsum.photos/seed/team/800/1000"
              alt="Our team"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>

        {/* Values */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif font-bold text-slate-900 mb-4">Why Choose Us</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((val, i) => {
            const Icon = val.icon;
            return (
              <motion.div 
                key={val.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-50 p-8 rounded-2xl text-center hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{val.title}</h3>
                <p className="text-slate-600">{val.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
