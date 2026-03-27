'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';

interface DestinationCardProps {
  title: string;
  location: string;
  imageUrl: string;
  delay?: number;
}

export default function DestinationCard({ title, location, imageUrl, delay = 0 }: DestinationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="group relative overflow-hidden rounded-2xl cursor-pointer"
    >
      <div className="aspect-[4/5] w-full relative">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-6 transform transition-transform duration-300 translate-y-2 group-hover:translate-y-0">
        <h3 className="text-2xl font-serif text-white mb-1">{title}</h3>
        <div className="flex items-center text-teal-300 text-sm font-medium">
          <MapPin className="w-4 h-4 mr-1" />
          {location}
        </div>
      </div>
    </motion.div>
  );
}
