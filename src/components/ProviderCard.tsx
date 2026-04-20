import { Star, MapPin, BadgeCheck } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface ProviderCardProps {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviews: number;
  zone: string;
  basePrice: number;
  imageUrl: string;
  isVerified: boolean;
}

export default function ProviderCard({
  id,
  name,
  category,
  rating,
  reviews,
  zone,
  basePrice,
  imageUrl,
  isVerified
}: ProviderCardProps) {
  return (
    <Link href={`/provider/${id}`} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex gap-4 active:bg-gray-50 transition-colors block">
      <div className="relative w-20 h-20 shrink-0">
        <div className="w-full h-full rounded-xl bg-gray-200 overflow-hidden">
          {/* using unoptimized for mock placeholder */}
          <Image src={imageUrl} alt={name} fill className="object-cover" unoptimized />
        </div>
        {isVerified && (
          <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-sm">
            <BadgeCheck className="w-5 h-5 text-blue-500" />
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-bold text-gray-900 truncate pr-2">{name}</h3>
          <div className="flex items-center gap-1 shrink-0 bg-yellow-50 px-1.5 py-0.5 rounded-lg">
            <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-bold text-yellow-700">{rating}</span>
          </div>
        </div>

        <p className="text-sm font-medium text-gray-500 mb-2">{category}</p>

        <div className="flex items-center gap-4 text-xs text-gray-400 font-medium">
          <div className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            <span className="truncate max-w-[80px]">{zone}</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-gray-900 font-bold">{basePrice} MT</span> / base
          </div>
        </div>
      </div>
    </Link>
  );
}
