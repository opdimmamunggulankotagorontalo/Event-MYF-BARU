import React from 'react';
import { ArrowUpRight, Instagram, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import {
  SITE_CONFIG,
  getWhatsAppUrl,
  isWhatsAppConfigured,
} from '../../config/site';
import { useActionModal } from '../../context/ActionModalContext';
import { AnimatedSection } from '../shared/AnimatedSection';
import { SectionHeading } from '../ui/SectionHeading';

export function Contact() {
  const { openWhatsAppFallback } = useActionModal();

  const generalInquiryMessage = [
    "Assalamu'alaikum warahmatullahi wabarakatuh.",
    '',
    'Halo, Panitia Muhammadiyah Youth Festival 2027.',
    'Saya ingin menanyakan informasi terkait pelaksanaan dan pendaftaran MYF 2027.',
    '',
    'Terima kasih.',
  ].join('\n');

  const whatsappHref = getWhatsAppUrl(generalInquiryMessage);

  return (
    <section
      id="contact"
      className="bg-[#231356] text-[#F5F0FC] py-20 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Organizer Identity Column */}
          <AnimatedSection className="lg:col-span-6">
            <SectionHeading
              index="07"
              eyebrow="Penyelenggara & Kontak"
              title="Contact & Organizer."
              theme="dark"
            />

            <div className="mt-8 space-y-4">
              <div>
                <p className="text-xs font-medium text-[#B99AE1]">Organisasi Penyelenggara</p>
                <p className="mt-1 text-xl sm:text-2xl font-bold text-white leading-snug">
                  {SITE_CONFIG.organizer.organization}
                </p>
                <p className="mt-1 text-base font-medium text-[#D7C7F0]">
                  {SITE_CONFIG.organizer.institution}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#E2C675]">
                  Periode {SITE_CONFIG.organizer.period.replace('OPDIM ', '')}
                </p>
              </div>

              <div className="pt-4 border-t border-white/12">
                <p className="text-xs text-[#B99AE1]">Slogan Organisasi</p>
                <p className="mt-1 font-serif italic text-xl text-[#E6DAF8]">
                  &ldquo;{SITE_CONFIG.organizer.slogan}&rdquo;
                </p>
              </div>
            </div>
          </AnimatedSection>

          {/* Contact Channels Column */}
          <AnimatedSection delay={0.1} className="lg:col-span-6 space-y-4">
            {/* Official WhatsApp Contact Card */}
            <div className="rounded-xl border border-white/14 bg-[#190D40]/85 p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#E2C675] tracking-wide">
                    Narahubung Resmi Panitia
                  </p>
                  <p className="mt-1.5 text-lg font-bold text-white">
                    {SITE_CONFIG.contact.contactPersonName}
                  </p>
                  <p className="mt-0.5 text-sm text-[#CFC0E8]">
                    {SITE_CONFIG.contact.contactRole}
                  </p>
                  <p className="mt-2 font-mono tabular-nums text-sm text-[#E2C675]">
                    {SITE_CONFIG.contact.whatsappDisplay}
                  </p>
                </div>
                <MessageCircle className="w-6 h-6 text-[#C9A84C] shrink-0" />
              </div>

              <div className="mt-6">
                {isWhatsAppConfigured && whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#C9A84C] px-5 py-3 text-sm font-semibold text-[#170C38] hover:bg-[#D9B95E] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Hubungi via WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => openWhatsAppFallback(generalInquiryMessage)}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#C9A84C] px-5 py-3 text-sm font-semibold text-[#170C38] hover:bg-[#D9B95E] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Hubungi via WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Location & Social Channels */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/12 bg-[#190D40]/70 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#E2C675] mb-2">
                  <MapPin className="w-4 h-4" />
                  <span>Lokasi Kegiatan</span>
                </div>
                <p className="text-sm font-semibold text-white">
                  {SITE_CONFIG.eventLocationShort}
                </p>
                <p className="mt-1 text-xs text-[#CFC0E8] leading-relaxed">
                  {SITE_CONFIG.eventLocationFull}
                </p>
              </div>

              <div className="rounded-xl border border-white/12 bg-[#190D40]/70 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#E2C675] mb-2">
                  <Instagram className="w-4 h-4" />
                  <span>Media Sosial Resmi</span>
                </div>
                <p className="text-sm font-semibold text-white">
                  {SITE_CONFIG.contact.instagramHandle}
                </p>
                {SITE_CONFIG.contact.instagramUrl ? (
                  <a
                    href={SITE_CONFIG.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#E2C675] hover:underline"
                  >
                    <span>Kunjungi Instagram</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <p className="mt-1 text-xs text-[#B99AE1]">
                    Tautan akun resmi dapat diperbarui pada konfigurasi panitia.
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-xs text-[#B99AE1] pt-1">
              <ShieldCheck className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5" />
              <span>
                Seluruh informasi resmi, tautan Tally, dan verifikasi kontingen hanya dilakukan
                melalui website myf.my.id dan narahubung resmi OPDIM VISTARA 2026–2027.
              </span>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
