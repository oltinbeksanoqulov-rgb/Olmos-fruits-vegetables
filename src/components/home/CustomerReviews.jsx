import React from 'react';
import { Star, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function CustomerReviews() {
  const { t, lang } = useLanguage();

  const reviews = [
    {
      id: 1,
      name: 'Nodira Salimova',
      locationUz: 'Toshkent, Mirzo Ulug\'bek tumani',
      locationEn: 'Tashkent, Mirzo Ulugbek district',
      locationRu: 'Ташкент, Мирзо-Улугбекский район',
      rating: 5,
      dateUz: 'Kecha',
      dateEn: 'Yesterday',
      dateRu: 'Вчера',
      commentUz: 'Olmosdan har hafta meva va sabzavotlar olamiz. Pomidor va qulupnaylar judayam yangi va shirin keldi. Kuryer 1.5 soatda yetkazib berdi!',
      commentEn: 'We order fresh produce from Olmos every week. Tomatoes and strawberries arrived so fresh and sweet. Courier delivered in 1.5 hours!',
      commentRu: 'Заказываем овощи и фрукты в Olmos каждую неделю. Помидоры и клубника приехали свежайшие и сладкие. Курьер доставил за полтора часа!',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 2,
      name: 'Akmal Zokirov',
      locationUz: 'Toshkent, Yunusobod',
      locationEn: 'Tashkent, Yunusabad',
      locationRu: 'Ташкент, Юнусабад',
      rating: 5,
      dateUz: '3 kun oldin',
      dateEn: '3 days ago',
      dateRu: '3 дня назад',
      commentUz: 'Bozorga borib og\'ir yuk ko\'tarish shart emas endi. Sifatiga gap yo\'q, mevalar saralangan, chirigan yoki ezilgani yo\'q. Rahmat sizlarga!',
      commentEn: 'No need to carry heavy bags from bazaars anymore. Quality is top notch — hand-picked produce, not a single bruised fruit. Thank you!',
      commentRu: 'Больше не нужно ходить на базар и носить тяжелые пакеты. Качество отличное, фрукты отборные, ни одного мятого. Большое спасибо!',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 3,
      name: 'Dilnoza Karimova',
      locationUz: 'Toshkent, Chilonzor',
      locationEn: 'Tashkent, Chilanzar',
      locationRu: 'Ташкент, Чиланзар',
      rating: 5,
      dateUz: '1 hafta oldin',
      dateEn: '1 week ago',
      dateRu: '1 неделю назад',
      commentUz: 'Ko\'katlar jamlanmasi va sariq sabzi oldim. Palov ajoyib chiqdi. Qulay to\'lov tizimi bor ekan, Click orqali tezda to\'ladim.',
      commentEn: 'Ordered fresh greens bundle and yellow carrots. Traditional plov turned out delicious! Convenient online payment via Click.',
      commentRu: 'Взяла набор зелени и желтую морковь. Плов получился невероятным! Очень удобная оплата через Click.',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80'
    }
  ];

  return (
    <section className="py-8 sm:py-12 bg-white/60 dark:bg-[#121E17]/60 border-y border-gray-100 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#35A853] uppercase tracking-wider mb-2">
            <Star className="w-4 h-4 fill-[#35A853]" />
            <span>{t('customerRating')}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white">
            {t('customerReviews')}
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-2">
            {t('customerReviewsSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev) => {
            const comment = lang === 'en' ? rev.commentEn : (lang === 'ru' ? rev.commentRu : rev.commentUz);
            const location = lang === 'en' ? rev.locationEn : (lang === 'ru' ? rev.locationRu : rev.locationUz);
            const date = lang === 'en' ? rev.dateEn : (lang === 'ru' ? rev.dateRu : rev.dateUz);

            return (
              <div
                key={rev.id}
                className="p-6 rounded-3xl bg-white dark:bg-[#16241C] border border-gray-100 dark:border-[#273E30] shadow-soft hover:shadow-soft-hover dark:hover:shadow-dark-hover transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 text-amber-400">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-[11px] text-gray-400 font-medium">{date}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed italic">
                    "{comment}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-gray-100 dark:border-white/5">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    className="w-10 h-10 rounded-full object-cover border border-[#075B2A]/30"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white truncate">
                        {rev.name}
                      </h4>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#35A853]" />
                    </div>
                    <p className="text-[11px] text-gray-400 truncate">
                      {location}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
