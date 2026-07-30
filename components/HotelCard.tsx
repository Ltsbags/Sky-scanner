'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Hotel } from '@/lib/types';
import { Star, MapPin, Wifi, Sparkles, ExternalLink, ShieldCheck, Building2 } from 'lucide-react';

interface HotelCardProps {
  hotel: Hotel;
}

export function HotelCard({ hotel }: HotelCardProps) {
  const [selectedImage, setSelectedImage] = useState(hotel.mainImage);

  const cheapestProvider = hotel.providers[0];

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row">
      {/* Hotel Image & Gallery Preview */}
      <div className="md:w-72 h-56 md:h-auto relative shrink-0 overflow-hidden bg-slate-100 dark:bg-slate-800">
        <Image
          src={selectedImage}
          alt={hotel.name}
          fill
          referrerPolicy="no-referrer"
          className="object-cover transition-transform duration-500 hover:scale-105"
        />

        {hotel.featured && (
          <div className="absolute top-3 left-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md">
            SkyScenar Premier
          </div>
        )}

        {/* Thumbnail Selector overlay */}
        {hotel.images.length > 1 && (
          <div className="absolute bottom-3 left-3 right-3 flex items-center space-x-1.5 overflow-x-auto p-1 bg-black/40 backdrop-blur-md rounded-xl">
            {hotel.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(img)}
                className={`relative w-10 h-10 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                  selectedImage === img ? 'border-cyan-400 scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <Image src={img} alt="Thumbnail" fill referrerPolicy="no-referrer" className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Hotel Details & Metasearch Breakdown */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-black text-slate-900 dark:text-white leading-tight">{hotel.name}</h3>
                <div className="flex items-center text-amber-400 shrink-0">
                  {Array.from({ length: hotel.starRating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-1">
                <MapPin className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                <span>{hotel.locationDescription} • {hotel.distanceFromCenter}</span>
              </p>
            </div>

            <div className="bg-blue-600 dark:bg-blue-500 text-white p-2 rounded-2xl text-center shrink-0 shadow-md">
              <span className="text-sm font-black block leading-none">{hotel.guestRating}</span>
              <span className="text-[9px] font-semibold tracking-wider uppercase block text-blue-100 mt-0.5">
                {hotel.guestRating >= 9.5 ? 'Superb' : hotel.guestRating >= 9.0 ? 'Exceptional' : 'Very Good'}
              </span>
            </div>
          </div>

          {/* Room Type & Amenities */}
          <div className="mt-3">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
              {hotel.roomType}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {hotel.amenities.slice(0, 4).map((amenity, idx) => (
                <span
                  key={idx}
                  className="text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-md"
                >
                  {amenity}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Metasearch Providers Bar */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block">
              Metasearch Compared Providers
            </span>
            <div className="flex flex-wrap gap-2 text-xs">
              {hotel.providers.map((p, idx) => (
                <span key={idx} className="text-slate-600 dark:text-slate-300 font-medium">
                  {p.name}: <strong className="text-slate-900 dark:text-white">{hotel.currency}{p.pricePerNight.toLocaleString('en-IN')}</strong>
                  {idx < hotel.providers.length - 1 && <span className="ml-2 text-slate-300">•</span>}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4">
            <div className="text-left sm:text-right">
              {hotel.originalPricePerNight && (
                <span className="text-xs text-slate-400 line-through block">{hotel.currency}{hotel.originalPricePerNight.toLocaleString('en-IN')}</span>
              )}
              <div className="text-xl font-black text-blue-600 dark:text-cyan-400">
                {hotel.currency}{cheapestProvider.pricePerNight.toLocaleString('en-IN')}
                <span className="text-[10px] font-normal text-slate-500"> / night</span>
              </div>
            </div>

            <a
              href={cheapestProvider.dealUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold rounded-2xl text-xs shadow-lg shadow-blue-500/20 flex items-center space-x-1 transition-transform hover:scale-105 shrink-0"
            >
              <span>View Deal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
