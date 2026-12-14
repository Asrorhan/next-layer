import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  MessageSquare,
  Headphones,
  Monitor,
  ShoppingCart,
  Calendar,
  Search,
  ClipboardList,
  Code2,
  Rocket,
  LifeBuoy,
  Sparkles,
} from 'lucide-react';

export default function Home() {
  const { t } = useTranslation();

  const trustBadges = [
    { icon: CheckCircle2, label: t('trust.t1') },
    { icon: Cpu, label: t('trust.t2') },
    { icon: MessageSquare, label: t('trust.t3') },
    { icon: Headphones, label: t('trust.t4') },
  ];

  const coreServices = [
    {
      icon: Monitor,
      title: t('services.items.web.title'),
      description: t('services.items.web.desc'),
    },
    {
      icon: ShoppingCart,
      title: t('services.items.ecom.title'),
      description: t('services.items.ecom.desc'),
    },
    {
      icon: Calendar,
      title: t('services.items.booking.title'),
      description: t('services.items.booking.desc'),
    },
  ];

  const processSteps = [
    { step: t('process.s1Title'), icon: Search, desc: t('process.s1Desc') },
    { step: t('process.s2Title'), icon: ClipboardList, desc: t('process.s2Desc') },
    { step: t('process.s3Title'), icon: Code2, desc: t('process.s3Desc') },
    { step: t('process.s4Title'), icon: Rocket, desc: t('process.s4Desc') },
    { step: t('process.s5Title'), icon: LifeBuoy, desc: t('process.s5Desc') },
  ];

  return (
    <div className="bg-[#09090B] text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-linear-to-b from-[#09090B] via-[#0E0E12] to-[#09090B] pt-12 pb-20 lg:pt-16 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E2B86B] bg-[#E2B86B]/10 border border-[#E2B86B]/25 px-3.5 py-1.5 rounded-full">
                <Sparkles className="w-3.5 h-3.5" />
                {t('hero.badge')}
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-white leading-[1.12] tracking-tight">
                {t('hero.title1')}{' '}
                <span className="text-transparent bg-clip-text bg-linear-to-r from-[#F3D59B] to-[#C8963E]">
                  {t('hero.title2')}
                </span>
              </h1>
              <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl">
                {t('hero.subtitle')}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-[#E2B86B] hover:bg-[#d4a654] text-[#09090B] font-bold px-6 py-3.5 rounded-xl transition-all shadow-lg shadow-[#E2B86B]/15"
                >
                  {t('hero.ctaPrimary')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center justify-center bg-zinc-900 hover:bg-zinc-800 text-white font-medium px-6 py-3.5 rounded-xl border border-zinc-800 hover:border-[#E2B86B]/40 transition-colors"
                >
                  {t('hero.ctaSecondary')}
                </Link>
              </div>
            </div>

            {/* Right VLADA Character Card */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-md lg:max-w-lg">
                <div className="absolute -inset-2 rounded-3xl bg-linear-to-tr from-[#E2B86B]/20 via-transparent to-[#E2B86B]/10 blur-2xl" />
                <div className="relative rounded-3xl bg-black p-3 border border-[#E2B86B]/30 shadow-2xl">
                  <img
                    src="/vlada-hero.jpg"
                    alt="VLADA Digital Assistant"
                    className="w-full h-auto rounded-2xl object-cover"
                  />
                  {/* Floating Glass Badge */}
                  <div className="mt-3 rounded-2xl bg-zinc-950/90 border border-[#E2B86B]/20 p-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#E2B86B]">
                        {t('hero.featuredBadge')}
                      </p>
                      <p className="text-sm font-bold text-white mt-0.5">
                        {t('hero.mockupTitle')}
                      </p>
                    </div>
                    <Link
                      to="/services"
                      className="shrink-0 text-xs font-bold bg-[#E2B86B]/15 text-[#E2B86B] hover:bg-[#E2B86B] hover:text-[#09090B] px-3.5 py-2 rounded-lg transition-colors"
                    >
                      {t('hero.liveDemo')}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Strip */}
          <div className="mt-16 pt-8 border-t border-zinc-800/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustBadges.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E2B86B]/10 border border-[#E2B86B]/20 flex items-center justify-center text-[#E2B86B] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium text-zinc-300">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20 bg-[#0C0C0F] border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              {t('services.homeTitle')}
            </h2>
            <p className="mt-3 text-zinc-400">
              {t('services.homeSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreServices.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="bg-[#121216] hover:bg-[#16161B] rounded-2xl p-8 border border-zinc-800 hover:border-[#E2B86B]/40 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#E2B86B]/10 border border-[#E2B86B]/20 text-[#E2B86B] flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E2B86B] hover:text-[#F3D59B] transition-colors"
                  >
                    {t('services.learnMore')}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Coffee & Friendly Vibe Banner */}
      <section className="py-20 bg-[#09090B] border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-black border border-[#E2B86B]/25 p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <img
                src="/vlada-coffee.jpg"
                alt="VLADA Coffee Break"
                className="w-full max-w-sm mx-auto rounded-2xl object-cover"
              />
            </div>
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-[#E2B86B]">
                {t('process.tag')}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {t('process.title')}
              </h2>
              <p className="text-base text-zinc-400 leading-relaxed">
                {t('process.subtitle')}
              </p>
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-[#E2B86B] hover:bg-[#d4a654] text-[#09090B] font-bold px-6 py-3 rounded-xl transition-colors"
                >
                  {t('nav.quote')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* 5 Steps */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {processSteps.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="flex flex-col items-start lg:items-center lg:text-center">
                  <div className="w-14 h-14 rounded-2xl bg-[#121216] border border-[#E2B86B]/30 flex items-center justify-center text-[#E2B86B] mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">
                    {item.step}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}