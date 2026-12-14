import { Link } from "react-router-dom";
import { Mail, MapPin } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-[#070709] border-t border-[#E2B86B]/15 pt-12 pb-8 text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-linear-to-br from-[#E2B86B] to-[#B8893D] flex items-center justify-center text-[#09090B] font-black text-lg">
                V
              </div>
              <span className="text-xl font-extrabold text-white tracking-wider">
                VLADA
              </span>
            </Link>
            <p className="text-sm text-zinc-400 max-w-xs leading-relaxed">
              {t("footer.tagline")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-[#E2B86B] uppercase tracking-wider mb-4">
              {t("footer.company")}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/services"
                  className="hover:text-[#E2B86B] transition-colors"
                >
                  {t("nav.services")}
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio"
                  className="hover:text-[#E2B86B] transition-colors"
                >
                  {t("nav.portfolio")}
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-[#E2B86B] transition-colors"
                >
                  {t("nav.about")}
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-[#E2B86B] transition-colors"
                >
                  {t("nav.contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold text-[#E2B86B] uppercase tracking-wider mb-4">
              {t("footer.touch")}
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#E2B86B]" />
                <a
                  href="mailto:vlada.studio.lv@gmail.com"
                  className="hover:text-[#E2B86B] transition-colors"
                >
                  vlada.studio.lv@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#E2B86B]" />
                <span>Riga, Latvia</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            © {new Date().getFullYear()} VLADA. {t("footer.rights")}
          </p>
          <p>{t("footer.studio")}</p>
        </div>
      </div>
    </footer>
  );
}
