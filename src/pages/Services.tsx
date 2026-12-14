import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Monitor,
  ShoppingCart,
  Calendar,
  Code2,
  RefreshCw,
  Layers,
  ArrowRight,
  Check,
} from 'lucide-react';

export default function Services() {
  const { t } = useTranslation();

  const services = [
    {
      icon: Monitor,
      title: t('services.items.web.title'),
      description: t('services.items.web.desc'),
      features: [t('services.items.web.f1'), t('services.items.web.f2'), t('services.items.web.f3')],
    },
    {
      icon: ShoppingCart,
      title: t('services.items.ecom.title'),
      description: t('services.items.ecom.desc'),
      features: [t('services.items.ecom.f1'), t('services.items.ecom.f2'), t('services.items.ecom.f3')],
    },
    {
      icon: Calendar,
      title: t('services.items.booking.title'),
      description: t('services.items.booking.desc'),
      features: [t('services.items.booking.f1'), t('services.items.booking.f2'), t('services.items.booking.f3')],
    },
    {
      icon: Code2,
      title: t('services.items.custom.title'),
      description: t('services.items.custom.desc'),
      features: [t('services.items.custom.f1'), t('services.items.custom.f2'), t('services.items.custom.f3')],
    },
    {
      icon: RefreshCw,
      title: t('services.items.redesign.title'),
      description: t('services.items.redesign.desc'),
      features: [t('services.items.redesign.f1'), t('services.items.redesign.f2'), t('services.items.redesign.f3')],
    },
    {
      icon: Layers,
      title: t('services.items.support.title'),
      description: t('services.items.support.desc'),
      features: [t('services.items.support.f1'), t('services.items.support.f2'), t('services.items.support.f3')],
    },
  ];

  return (
    <div className="bg-[#09090B] text-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#E2B86B]">
            {t('services.tag')}
          </span>
          <h1 className="mt-2 text-4xl font-extrabold text-white tracking-tight">
            {t('services.pageTitle')}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-zinc-400 leading-relaxed">
            {t('services.pageSubtitle')}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="bg-[#121216] rounded-2xl p-8 border border-zinc-800 hover:border-[#E2B86B]/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#E2B86B]/10 border border-[#E2B86B]/20 text-[#E2B86B] flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h2 className="text-xl font-bold text-white mb-3">
                    {service.title}
                  </h2>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-2.5 mb-8">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5 text-xs font-medium text-zinc-300">
                        <Check className="w-4 h-4 text-[#E2B86B] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E2B86B] hover:text-[#F3D59B] transition-colors"
                >
                  {t('services.requestService')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-20 rounded-3xl bg-[#121216] border border-[#E2B86B]/25 p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              {t('services.ctaTitle')}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-zinc-400">
              {t('services.ctaDesc')}
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-[#E2B86B] hover:bg-[#d4a654] text-[#09090B] font-bold px-6 py-3.5 rounded-xl transition-colors shrink-0"
          >
            {t('services.ctaBtn')}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}