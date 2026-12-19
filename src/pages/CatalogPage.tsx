import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { apartments, Apartment } from '../data/apartments';
import ApartmentCard from '../components/ApartmentCard';

interface Props {
  onBook: (apartment: Apartment) => void;
}

export default function CatalogPage({ onBook }: Props) {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 20000]);
  const [guestsFilter, setGuestsFilter] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>('popular');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = [...apartments];

    // Search
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(apt =>
        apt.title.toLowerCase().includes(q) ||
        apt.address.toLowerCase().includes(q) ||
        apt.metro.toLowerCase().includes(q)
      );
    }

    // Type filter
    if (typeFilter !== 'all') {
      result = result.filter(apt => apt.type === typeFilter);
    }

    // Price filter
    result = result.filter(apt => apt.price >= priceRange[0] && apt.price <= priceRange[1]);

    // Guests filter
    if (guestsFilter > 0) {
      result = result.filter(apt => apt.guests >= guestsFilter);
    }

    // Sort
    switch (sortBy) {
      case 'price_asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'area':
        result.sort((a, b) => b.area - a.area);
        break;
      default:
        result.sort((a, b) => b.reviews - a.reviews);
    }

    return result;
  }, [search, typeFilter, priceRange, guestsFilter, sortBy]);

  const activeFiltersCount = [
    typeFilter !== 'all',
    priceRange[0] > 0 || priceRange[1] < 20000,
    guestsFilter > 0,
  ].filter(Boolean).length;

  const resetFilters = () => {
    setTypeFilter('all');
    setPriceRange([0, 20000]);
    setGuestsFilter(0);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Каталог квартир</h1>
          <p className="text-gray-600">Найдено {filtered.length} {filtered.length === 1 ? 'квартира' : filtered.length < 5 ? 'квартиры' : 'квартир'}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Поиск по адресу, метро или названию..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border rounded-xl text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
            />
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-3 border rounded-xl text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none bg-white"
          >
            <option value="popular">По популярности</option>
            <option value="price_asc">Сначала дешевле</option>
            <option value="price_desc">Сначала дороже</option>
            <option value="rating">По рейтингу</option>
            <option value="area">По площади</option>
          </select>

          {/* Filter toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium border transition-colors ${
              showFilters || activeFiltersCount > 0
                ? 'bg-primary-50 border-primary-200 text-primary-700'
                : 'border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Фильтры
            {activeFiltersCount > 0 && (
              <span className="bg-primary-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {activeFiltersCount}
              </span>
            )}
          </button>
        </div>

        {/* Filters Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-8"
            >
              <div className="bg-white border rounded-2xl p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Type */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-3 block">Тип квартиры</label>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { value: 'all', label: 'Все' },
                        { value: 'studio', label: 'Студия' },
                        { value: '1room', label: '1 комната' },
                        { value: '2rooms', label: '2 комнаты' },
                        { value: '3rooms', label: '3 комнаты' },
                      ].map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => setTypeFilter(opt.value)}
                          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                            typeFilter === opt.value
                              ? 'bg-primary-600 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-3 block">
                      Цена за сутки: {priceRange[0].toLocaleString()} — {priceRange[1].toLocaleString()} ₽
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="range"
                        min={0}
                        max={20000}
                        step={500}
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                        className="flex-1 accent-primary-600"
                      />
                      <input
                        type="range"
                        min={0}
                        max={20000}
                        step={500}
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                        className="flex-1 accent-primary-600"
                      />
                    </div>
                  </div>

                  {/* Guests */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-3 block">Минимум гостей</label>
                    <div className="flex flex-wrap gap-2">
                      {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                        <button
                          key={n}
                          onClick={() => setGuestsFilter(n)}
                          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                            guestsFilter === n
                              ? 'bg-primary-600 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {n === 0 ? 'Любое' : `${n}+`}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {activeFiltersCount > 0 && (
                  <div className="mt-4 pt-4 border-t flex items-center justify-between">
                    <span className="text-sm text-gray-500">Выбрано фильтров: {activeFiltersCount}</span>
                    <button
                      onClick={resetFilters}
                      className="flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700 font-medium"
                    >
                      <X className="w-4 h-4" /> Сбросить
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((apt, i) => (
              <ApartmentCard key={apt.id} apartment={apt} onBook={onBook} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🏠</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Ничего не найдено</h3>
            <p className="text-gray-600 mb-6">Попробуйте изменить параметры поиска</p>
            <button
              onClick={() => { setSearch(''); resetFilters(); }}
              className="text-primary-600 font-medium hover:text-primary-700"
            >
              Сбросить фильтры
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
