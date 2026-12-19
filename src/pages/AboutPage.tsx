import { motion } from 'framer-motion';
import { CheckCircle2, Award, Users, Building } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-primary-900 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">О компании «ПитерДом»</h1>
            <p className="text-lg text-primary-200 leading-relaxed">
              Мы — петербургская компания, которая с 2015 года сдаёт квартиры посуточно. 
              Не агрегатор, не посредник — мы лично управляем каждым объектом и отвечаем за качество.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Наша история</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Всё началось в 2015 году с одной квартиры на Невском проспекте. Основатель компании, 
                  Алексей, сам столкнулся с проблемой поиска хорошего жилья посуточно в Петербурге — 
                  либо завышенные цены, либо ужасное состояние, либо отсутствие поддержки.
                </p>
                <p>
                  Решив исправить ситуацию, он начал постепенно расширять портфель объектов, 
                  уделяя внимание каждой детали: от качества ремонта до набора посуды на кухне. 
                  Сегодня в нашем управлении 30 квартир в лучших районах города.
                </p>
                <p>
                  Мы гордимся тем, что 70% наших гостей возвращаются снова или рекомендуют нас друзьям. 
                  Это лучшая оценка нашей работы.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-primary-50 p-6 rounded-2xl text-center"
              >
                <Building className="w-8 h-8 text-primary-600 mx-auto mb-3" />
                <div className="text-3xl font-bold text-primary-700">30</div>
                <div className="text-sm text-gray-600 mt-1">квартир</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-accent-400/10 p-6 rounded-2xl text-center"
              >
                <Users className="w-8 h-8 text-accent-500 mx-auto mb-3" />
                <div className="text-3xl font-bold text-accent-500">5000+</div>
                <div className="text-sm text-gray-600 mt-1">гостей</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-green-50 p-6 rounded-2xl text-center"
              >
                <Award className="w-8 h-8 text-green-600 mx-auto mb-3" />
                <div className="text-3xl font-bold text-green-600">4.8</div>
                <div className="text-sm text-gray-600 mt-1">средний рейтинг</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="bg-purple-50 p-6 rounded-2xl text-center"
              >
                <CheckCircle2 className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                <div className="text-3xl font-bold text-purple-600">9</div>
                <div className="text-sm text-gray-600 mt-1">лет опыта</div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Наши принципы</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Честность',
                desc: 'Фото соответствуют реальности. Цена на сайте — финальная, без скрытых доплат за уборку или бельё.',
                color: 'primary',
              },
              {
                title: 'Качество',
                desc: 'Регулярно обновляем мебель и технику. Профессиональная уборка. Свежее бельё после каждого гостя.',
                color: 'green',
              },
              {
                title: 'Забота',
                desc: 'Круглосуточная поддержка на связи. Встретим лично, покажем квартиру, поможем с рекомендациями по городу.',
                color: 'purple',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-gray-50"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Наша команда</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Алексей Иванов', role: 'Основатель и директор', emoji: '👨‍💼' },
              { name: 'Мария Петрова', role: 'Менеджер по бронированиям', emoji: '👩‍💻' },
              { name: 'Дмитрий Козлов', role: 'Управляющий объектами', emoji: '👨‍🔧' },
              { name: 'Елена Смирнова', role: 'Служба поддержки', emoji: '👩‍💼' },
            ].map((person, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 bg-white rounded-2xl card-shadow"
              >
                <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                  {person.emoji}
                </div>
                <h3 className="font-semibold text-gray-900">{person.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{person.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Работаем официально</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Предоставляем все необходимые документы: договор краткосрочной аренды, чек, 
            отчётные документы для бухгалтерии. Работаем с физическими и юридическими лицами.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {['ИП Иванов А.С.', 'ИНН 781234567890', 'ОГРНИП 318784700012345', 'Работаем с 2015 г.'].map((item, i) => (
              <span key={i} className="bg-gray-100 px-4 py-2 rounded-full text-sm text-gray-700">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
