import { Link } from 'react-router-dom';
import { Building2, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-lg font-bold leading-tight block">ПитерДом</span>
                <span className="text-xs text-primary-300 leading-tight">Квартиры посуточно</span>
              </div>
            </div>
            <p className="text-primary-300 text-sm leading-relaxed">
              Сдаём квартиры посуточно в Санкт-Петербурге с 2015 года. Только проверенные объекты с отличным ремонтом.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-primary-200">Навигация</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-primary-300 hover:text-white text-sm transition-colors">Главная</Link></li>
              <li><Link to="/catalog" className="text-primary-300 hover:text-white text-sm transition-colors">Каталог квартир</Link></li>
              <li><Link to="/about" className="text-primary-300 hover:text-white text-sm transition-colors">О компании</Link></li>
              <li><Link to="/contacts" className="text-primary-300 hover:text-white text-sm transition-colors">Контакты</Link></li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-primary-200">Информация</h3>
            <ul className="space-y-3">
              <li><span className="text-primary-300 text-sm">Правила заселения</span></li>
              <li><span className="text-primary-300 text-sm">Условия бронирования</span></li>
              <li><span className="text-primary-300 text-sm">Политика отмены</span></li>
              <li><span className="text-primary-300 text-sm">Частые вопросы</span></li>
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-primary-200">Контакты</h3>
            <ul className="space-y-3">
              <li>
                <a href="tel:+78121234567" className="flex items-center gap-2 text-primary-300 hover:text-white text-sm transition-colors">
                  <Phone className="w-4 h-4 shrink-0" />
                  +7 (812) 123-45-67
                </a>
              </li>
              <li>
                <a href="mailto:info@piterdom.ru" className="flex items-center gap-2 text-primary-300 hover:text-white text-sm transition-colors">
                  <Mail className="w-4 h-4 shrink-0" />
                  info@piterdom.ru
                </a>
              </li>
              <li>
                <span className="flex items-start gap-2 text-primary-300 text-sm">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                  Санкт-Петербург, Невский пр., 88
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-primary-400 text-sm">© 2024 ПитерДом. Все права защищены.</p>
          <p className="text-primary-400 text-sm">ИП Иванов А.С. • ИНН 781234567890</p>
        </div>
      </div>
    </footer>
  );
}
