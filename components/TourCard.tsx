import Image from 'next/image';
import { motion } from 'motion/react';
import { Clock, Star, Map } from 'lucide-react';
import Link from 'next/link';

interface TourCardProps {
  title: string;
  duration: string;
  rating: number;
  reviews: number;
  price: number;
  imageUrl: string;
  route?: string[];
  delay?: number;
}

export default function TourCard({ title, duration, rating, reviews, price, imageUrl, route, delay = 0 }: TourCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col"
    >
      <div className="relative h-64 w-full overflow-hidden">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-slate-900 flex items-center">
          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 mr-1" />
          {rating} <span className="text-slate-500 ml-1 font-normal">({reviews})</span>
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center text-sm text-slate-500 mb-3">
          <Clock className="w-4 h-4 mr-1.5 text-teal-600" />
          {duration}
        </div>
        <h3 className="text-xl font-serif font-bold text-slate-900 mb-4 line-clamp-2">{title}</h3>
        
        {route && route.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
              <Map className="w-3 h-3 mr-1" /> Route
            </div>
            <div className="flex flex-wrap gap-1.5">
              {route.map((stop, i) => (
                <div key={i} className="flex items-center">
                  <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md whitespace-nowrap">
                    {stop}
                  </span>
                  {i < route.length - 1 && <span className="text-slate-300 mx-0.5 text-xs">→</span>}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-sm text-slate-500 block">Starting from</span>
            <span className="text-2xl font-bold text-teal-600">${price}</span>
          </div>
          <Link href="/contact" className="bg-slate-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-teal-600 transition-colors">
            View Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
