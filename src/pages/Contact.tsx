import { useState, type FormEvent } from "react";
import { Mail, MapPin, Clock, Send, CheckCircle2, Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { supabase } from "../lib/supabase";

export default function Contact() {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "",
    details: "",
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { error: dbError } = await supabase.from("inquiries").insert([
        {
          name: formData.name,
          email: formData.email,
          project_type: formData.projectType,
          details: formData.details,
        },
      ]);

      if (dbError) console.error("Supabase error:", dbError);

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          subject: `VLADA Inquiry (${formData.projectType}) — ${formData.name}`,
          from_name: "VLADA Website",
          name: formData.name,
          email: formData.email,
          message: `Project Type: ${formData.projectType}\n\n${formData.details}`,
        }),
      });

      const data = await res.json();
      if (!data.success) {
        throw new Error(data.message || "Failed to send message");
      }

      setSubmitted(true);
    } catch {
      setError(
        "Something went wrong. Please try again or contact via WhatsApp.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#09090B] text-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#E2B86B]">
                {t("contact.tag")}
              </span>
              <h1 className="mt-2 text-4xl font-extrabold text-white tracking-tight">
                {t("contact.title")}
              </h1>
              <p className="mt-4 text-base text-zinc-400 leading-relaxed">
                {t("contact.subtitle")}
              </p>
            </div>

            <div className="space-y-6 pt-2">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#E2B86B]/10 border border-[#E2B86B]/20 text-[#E2B86B] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">
                    {t("contact.emailLabel")}
                  </h3>
                  <a
                    href="mailto:vlada.studio.lv@gmail.com"
                    className="text-sm text-zinc-400 hover:text-[#E2B86B] transition-colors"
                  >
                    vlada.studio.lv@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#E2B86B]/10 border border-[#E2B86B]/20 text-[#E2B86B] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">
                    {t("contact.locLabel")}
                  </h3>
                  <p className="text-sm text-zinc-400">Riga, Latvia</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#E2B86B]/10 border border-[#E2B86B]/20 text-[#E2B86B] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">
                    {t("contact.respLabel")}
                  </h3>
                  <p className="text-sm text-zinc-400">
                    {t("contact.respVal")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-[#121216] rounded-2xl p-8 sm:p-10 border border-zinc-800 shadow-2xl">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#E2B86B]/15 text-[#E2B86B] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">
                    {t("contact.successTitle")}
                  </h2>
                  <p className="text-sm text-zinc-400 max-w-md mx-auto">
                    {t("contact.successDesc")}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        projectType: "",
                        details: "",
                      });
                    }}
                    className="mt-4 text-sm font-semibold text-[#E2B86B] hover:underline"
                  >
                    {t("contact.sendAnother")}
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-white mb-6">
                    {t("contact.formTitle")}
                  </h2>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                        {t("contact.nameLabel")}{" "}
                        <span className="text-[#E2B86B]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#E2B86B] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                        {t("contact.emailInputLabel")}{" "}
                        <span className="text-[#E2B86B]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#E2B86B] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                        {t("contact.typeLabel")}{" "}
                        <span className="text-[#E2B86B]">*</span>
                      </label>
                      <select
                        required
                        value={formData.projectType}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            projectType: e.target.value,
                          })
                        }
                        className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-3 text-sm text-white focus:border-[#E2B86B] focus:outline-none"
                      >
                        <option value="" disabled>
                          {t("contact.typePlaceholder")}
                        </option>
                        <option value="restaurant-saas">
                          {t("services.items.custom.title")} (Restaurant SaaS)
                        </option>
                        <option value="business-website">
                          {t("services.items.web.title")}
                        </option>
                        <option value="ecommerce">
                          {t("services.items.ecom.title")}
                        </option>
                        <option value="booking-system">
                          {t("services.items.booking.title")}
                        </option>
                        <option value="redesign">
                          {t("services.items.redesign.title")}
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                        {t("contact.detailsLabel")}{" "}
                        <span className="text-[#E2B86B]">*</span>
                      </label>
                      <textarea
                        rows={4}
                        required
                        placeholder={t("contact.detailsPlaceholder")}
                        value={formData.details}
                        onChange={(e) =>
                          setFormData({ ...formData, details: e.target.value })
                        }
                        className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#E2B86B] focus:outline-none"
                      />
                    </div>

                    {error && <p className="text-sm text-rose-400">{error}</p>}

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#E2B86B] hover:bg-[#d4a654] disabled:opacity-60 text-[#09090B] font-bold py-3.5 px-6 rounded-xl transition-colors cursor-pointer"
                    >
                      {loading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <>
                          {t("contact.submit")}
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
