import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Clock, Star, MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';
import { apartments } from '../data/apartments';
import { Apartment } from '../data/apartments';
import ApartmentCard from '../components/ApartmentCard';

interface Props {
  onBook: (apartment: Apartment) => void;
}

export default function HomePage({ onBook }: Props) {
  const featured = apartments.slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 relative">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white/90 px-4 py-2 rounded-full text-sm mb-6">
                <Star className="w-4 h-4 text-accent-400 fill-accent-400" />
                Более 1000 довольных гостей за 2024 год
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Квартиры посуточно<br />в <span className="text-primary-200">Санкт-Петербурге</span>
              </h1>
              <p className="text-lg text-white/80 mb-8 max-w-xl">
                Уютные квартиры в лучших районах города. Собственная база объектов — без наценок посредников. Заселение за 15 минут.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/catalog"
                  className="bg-white text-primary-700 px-8 py-3.5 rounded-xl font-semibold hover:bg-primary-50 transition-colors inline-flex items-center gap-2"
                >
                  Смотреть квартиры
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:+78121234567"
                  className="border-2 border-white/30 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-white/10 transition-colors"
                >
                  Позвонить нам
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Почему выбирают нас</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Мы не агрегатор — мы лично управляем каждой квартирой и гарантируем качество</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: 'Безопасно', desc: 'Все квартиры проверены. Договор, чек, отчётные документы.' },
              { icon: Clock, title: 'Быстрое заселение', desc: 'Встретим, покажем, заселим за 15 минут. Круглосуточно.' },
              { icon: Star, title: 'Чистота и комфорт', desc: 'Профессиональная уборка после каждого гостя. Свежее бельё.' },
              { icon: MapPin, title: 'Лучшие локации', desc: 'Центр, метро рядом. Все квартиры в проверенных домах.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-2xl bg-gray-50 hover:bg-primary-50 transition-colors"
              >
                <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Apartments */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Популярные квартиры</h2>
              <p className="text-gray-600">Лучшие предложения этого месяца</p>
            </div>
            <Link
              to="/catalog"
              className="hidden sm:flex items-center gap-1 text-primary-600 font-medium hover:text-primary-700 transition-colors"
            >
              Все квартиры <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((apt, i) => (
              <ApartmentCard key={apt.id} apartment={apt} onBook={onBook} index={i} />
            ))}
          </div>
          <div className="text-center mt-10 sm:hidden">
            <Link
              to="/catalog"
              className="inline-flex items-center gap-2 text-primary-600 font-medium"
            >
              Смотреть все квартиры <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Как забронировать</h2>
            <p className="text-gray-600">Всего 4 простых шага до идеального проживания</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Выберите квартиру', desc: 'Изучите каталог, фото и отзывы' },
              { step: '02', title: 'Оставьте заявку', desc: 'Укажите даты и контактные данные' },
              { step: '03', title: 'Подтверждение', desc: 'Мы перезвоним за 15 минут' },
              { step: '04', title: 'Заселение', desc: 'Встретим и покажем квартиру' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl font-bold text-primary-100 mb-3">{item.step}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 lg:py-20 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Работаем напрямую — без посредников</h2>
              <p className="text-gray-600 mb-6">
                Все квартиры в нашем каталоге находятся в прямом управлении компании «ПитерДом». 
                Мы сами следим за состоянием, делаем ремонт, закупаем мебель и текстиль. 
                Это позволяет нам гарантировать стабильное качество и адекватные цены.
              </p>
              <ul className="space-y-3">
                {[
                  'Собственная служба уборки и обслуживания',
                  'Профессиональное постельное бельё и полотенца',
                  'Полный комплект бытовой техники',
                  'Круглосуточная поддержка гостей',
                  'Отчётные документы для командировочных',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-2xl card-shadow text-center">
                <div className="text-3xl font-bold text-primary-600 mb-1">9+</div>
                <div className="text-sm text-gray-600">лет на рынке</div>
              </div>
              <div className="bg-white p-6 rounded-2xl card-shadow text-center">
                <div className="text-3xl font-bold text-primary-600 mb-1">30</div>
                <div className="text-sm text-gray-600">квартир в управлении</div>
              </div>
              <div className="bg-white p-6 rounded-2xl card-shadow text-center">
                <div className="text-3xl font-bold text-primary-600 mb-1">4.8</div>
                <div className="text-sm text-gray-600">средний рейтинг</div>
              </div>
              <div className="bg-white p-6 rounded-2xl card-shadow text-center">
                <div className="text-3xl font-bold text-primary-600 mb-1">5000+</div>
                <div className="text-sm text-gray-600">довольных гостей</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hero-gradient rounded-3xl p-8 lg:p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Готовы забронировать?</h2>
            <p className="text-white/80 mb-8 max-w-lg mx-auto">
              Выберите квартиру из каталога или позвоните нам — поможем подобрать идеальный вариант
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/catalog"
                className="bg-white text-primary-700 px-8 py-3.5 rounded-xl font-semibold hover:bg-primary-50 transition-colors"
              >
                Открыть каталог
              </Link>
              <a
                href="tel:+78121234567"
                className="border-2 border-white/30 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-white/10 transition-colors"
              >
                +7 (812) 123-45-67
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
