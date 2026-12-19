import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Star, Users, Maximize, Bed, ArrowLeft, Wifi, Wind, Tv, Car, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { apartments, Apartment } from '../data/apartments';

interface Props {
  onBook: (apartment: Apartment) => void;
}

export default function ApartmentPage({ onBook }: Props) {
  const { id } = useParams();
  const apartment = apartments.find(a => a.id === Number(id));
  const [currentImage, setCurrentImage] = useState(0);

  if (!apartment) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Квартира не найдена</h2>
          <Link to="/catalog" className="text-primary-600 hover:text-primary-700 font-medium">
            Вернуться в каталог
          </Link>
        </div>
      </div>
    );
  }

  const typeLabel = {
    studio: 'Студия',
    '1room': '1-комнатная',
    '2rooms': '2-комнатная',
    '3rooms': '3-комнатная',
  }[apartment.type];

  const featureIcons: Record<string, any> = {
    'Wi-Fi': Wifi,
    'Кондиционер': Wind,
    'Телевизор': Tv,
    'Парковка': Car,
  };

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/catalog" className="text-gray-500 hover:text-primary-600 flex items-center gap-1">
              <ArrowLeft className="w-4 h-4" />
              Каталог
            </Link>
            <span className="text-gray-300">/</span>
            <span className="text-gray-900 font-medium truncate">{apartment.title}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="relative rounded-2xl overflow-hidden mb-6">
              <motion.img
                key={currentImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                src={apartment.images[currentImage]}
                alt={apartment.title}
                className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover"
              />
              {apartment.images.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentImage(currentImage === 0 ? apartment.images.length - 1 : currentImage - 1)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setCurrentImage(currentImage === apartment.images.length - 1 ? 0 : currentImage + 1)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {apartment.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentImage(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-colors ${
                      i === currentImage ? 'bg-white' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
              {apartment.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImage(i)}
                  className={`shrink-0 w-24 h-20 rounded-xl overflow-hidden border-2 transition-colors ${
                    i === currentImage ? 'border-primary-500' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Info */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-xs font-medium">{typeLabel}</span>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-accent-400 fill-accent-400" />
                  <span className="text-sm font-medium">{apartment.rating}</span>
                  <span className="text-sm text-gray-500">({apartment.reviews} отзывов)</span>
                </div>
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">{apartment.title}</h1>
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{apartment.address}</span>
                <span className="text-primary-600 font-medium">м. {apartment.metro}</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {[
                { icon: Bed, label: 'Комнаты', value: `${apartment.rooms}` },
                { icon: Maximize, label: 'Площадь', value: `${apartment.area} м²` },
                { icon: Users, label: 'Гости', value: `до ${apartment.guests}` },
                { icon: Star, label: 'Этаж', value: `${apartment.floor}/${apartment.totalFloors}` },
              ].map((stat, i) => (
                <div key={i} className="bg-gray-50 rounded-xl p-4 text-center">
                  <stat.icon className="w-5 h-5 text-primary-600 mx-auto mb-2" />
                  <div className="text-sm text-gray-500">{stat.label}</div>
                  <div className="font-semibold text-gray-900">{stat.value}</div>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">О квартире</h2>
              <p className="text-gray-600 leading-relaxed">{apartment.description}</p>
            </div>

            {/* Features */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Удобства</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {apartment.features.map((feature, i) => {
                  const Icon = featureIcons[feature];
                  return (
                    <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                      {Icon ? (
                        <Icon className="w-5 h-5 text-primary-600 shrink-0" />
                      ) : (
                        <Check className="w-5 h-5 text-green-500 shrink-0" />
                      )}
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar - Booking */}
          <div className="lg:col-span-1">
            <div className="bg-white border rounded-2xl p-6 sticky top-24 card-shadow">
              <div className="mb-4">
                <span className="text-3xl font-bold text-primary-700">{apartment.price.toLocaleString()}</span>
                <span className="text-gray-500"> ₽/сутки</span>
              </div>

              <div className="space-y-3 mb-6 text-sm">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-500">Рейтинг</span>
                  <span className="font-medium flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-accent-400 fill-accent-400" />
                    {apartment.rating} ({apartment.reviews})
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-500">Метро</span>
                  <span className="font-medium text-primary-600">{apartment.metro}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-500">Макс. гостей</span>
                  <span className="font-medium">{apartment.guests} чел.</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-500">Заселение</span>
                  <span className="font-medium">14:00</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-500">Выселение</span>
                  <span className="font-medium">12:00</span>
                </div>
              </div>

              <button
                onClick={() => onBook(apartment)}
                className="w-full bg-primary-600 text-white py-3.5 rounded-xl font-semibold hover:bg-primary-700 transition-colors mb-3"
              >
                Забронировать
              </button>
              <a
                href="tel:+78121234567"
                className="w-full border-2 border-primary-600 text-primary-600 py-3 rounded-xl font-semibold hover:bg-primary-50 transition-colors text-center block"
              >
                Позвонить
              </a>

              <p className="text-xs text-gray-500 text-center mt-4">
                Бесплатная отмена за 24 часа до заезда
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
