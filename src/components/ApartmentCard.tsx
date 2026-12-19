import { Link } from 'react-router-dom';
import { MapPin, Star, Users, Maximize, Bed } from 'lucide-react';
import { Apartment } from '../data/apartments';
import { motion } from 'framer-motion';

interface Props {
  apartment: Apartment;
  onBook: (apartment: Apartment) => void;
  index?: number;
}

export default function ApartmentCard({ apartment, onBook, index = 0 }: Props) {
  const typeLabel = {
    studio: 'Студия',
    '1room': '1 комната',
    '2rooms': '2 комнаты',
    '3rooms': '3 комнаты',
  }[apartment.type];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="bg-white rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 group"
    >
      {/* Image */}
      <Link to={`/apartment/${apartment.id}`} className="relative overflow-hidden">
        <img
          src={apartment.images[0]}
          alt={apartment.title}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-primary-700">
          {typeLabel}
        </div>
        {apartment.rating >= 4.8 && (
          <div className="absolute top-3 right-3 bg-accent-400 text-white px-3 py-1 rounded-full text-xs font-bold">
            Топ
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <Link to={`/apartment/${apartment.id}`}>
            <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-1">
              {apartment.title}
            </h3>
          </Link>
          <div className="flex items-center gap-1 shrink-0">
            <Star className="w-4 h-4 text-accent-400 fill-accent-400" />
            <span className="text-sm font-medium text-gray-700">{apartment.rating}</span>
          </div>
        </div>

        <div className="flex items-center gap-1 text-gray-500 text-sm mb-3">
          <MapPin className="w-3.5 h-3.5" />
          <span className="line-clamp-1">{apartment.address}</span>
          <span className="text-primary-600 font-medium ml-1">м. {apartment.metro}</span>
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
          <span className="flex items-center gap-1">
            <Bed className="w-4 h-4" />
            {apartment.rooms} комн.
          </span>
          <span className="flex items-center gap-1">
            <Maximize className="w-4 h-4" />
            {apartment.area} м²
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            до {apartment.guests}
          </span>
        </div>

        <div className="flex items-center justify-between pt-3 border-t">
          <div>
            <span className="text-2xl font-bold text-primary-700">{apartment.price.toLocaleString()}</span>
            <span className="text-sm text-gray-500"> ₽/сутки</span>
          </div>
          <button
            onClick={() => onBook(apartment)}
            className="bg-primary-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-primary-700 transition-colors"
          >
            Забронировать
          </button>
        </div>
      </div>
    </motion.div>
  );
}
