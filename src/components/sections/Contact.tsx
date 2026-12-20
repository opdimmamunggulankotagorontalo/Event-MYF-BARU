import React from 'react';
import { ArrowUpRight, Calendar, Instagram, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import {
  OFFICIAL_CONTACTS,
  SITE_CONFIG,
  getWhatsAppUrl,
} from '../../config/site';
import { AnimatedSection } from '../shared/AnimatedSection';
import { OfficialBrandLockup } from '../ui/BrandEmblem';
import { SectionHeading } from '../ui/SectionHeading';

export function Contact() {
  const generalInquiryMessage = [
    "Assalamu'alaikum warahmatullahi wabarakatuh.",
    '',
    'Halo, Panitia Muhammadiyah Youth Festival 2027.',
    'Saya ingin menanyakan informasi terkait pelaksanaan, pembayaran, dan pendaftaran MYF 2027.',
    '',
    'Terima kasih.',
  ].join('\n');

  return (
    <section
      id="contact"
      className="bg-[#231356] text-[#F5F0FC] py-16 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Organizer Identity Column */}
          <AnimatedSection className="lg:col-span-5">
            <SectionHeading
              index="08"
              eyebrow="Penyelenggara & Narahubung"
              title="Kontak Resmi Panitia."
              theme="dark"
            />

            <div className="mt-8 space-y-5">
              <OfficialBrandLockup theme="dark" size="lg" />

              <div>
                <p className="text-xs font-medium text-[#B99AE1]">Organisasi Penyelenggara</p>
                <p className="mt-1 text-xl sm:text-2xl font-bold text-white leading-snug">
                  {SITE_CONFIG.organizer.organization}
                </p>
                <p className="mt-1 text-base font-medium text-[#D7C7F0]">
                  {SITE_CONFIG.organizer.institution}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#E2C675]">
                  Periode {SITE_CONFIG.organizer.period}
                </p>
              </div>

              <div className="pt-4 border-t border-white/12">
                <p className="text-xs text-[#B99AE1]">Slogan Organisasi</p>
                <p className="mt-1 font-serif italic text-xl text-[#E6DAF8]">
                  &ldquo;{SITE_CONFIG.organizer.slogan}&rdquo;
                </p>
              </div>

              {/* Location & Schedule Quick Card */}
              <div className="rounded-xl border border-white/12 bg-[#190D40]/70 p-5 space-y-3">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#E2C675] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-[#E2C675]">Lokasi Kegiatan</p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      {SITE_CONFIG.eventLocationFull}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 pt-2.5 border-t border-white/10">
                  <Calendar className="w-4 h-4 text-[#E2C675] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-[#E2C675]">Waktu Pelaksanaan</p>
                    <p className="mt-0.5 text-sm text-[#E5DAFA]">
                      {SITE_CONFIG.eventDateDisplay} · {SITE_CONFIG.eventHoursDisplay}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Official Contacts Column — Dual WhatsApp Contact Picker */}
          <AnimatedSection delay={0.1} className="lg:col-span-7 space-y-4">
            <div className="rounded-xl border border-white/14 bg-[#190D40]/85 p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4 mb-5">
                <div>
                  <p className="text-xs font-semibold text-[#E2C675] tracking-wide uppercase">
                    Pilih Narahubung Resmi Panitia
                  </p>
                  <p className="mt-1 text-sm text-[#D7C7F0]">
                    Hubungi salah satu narahubung resmi berikut via WhatsApp untuk konfirmasi
                    pendaftaran, informasi pembayaran, atau pertanyaan teknis.
                  </p>
                </div>
                <MessageCircle className="w-6 h-6 text-[#C9A84C] shrink-0 hidden sm:block" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {OFFICIAL_CONTACTS.map((contact, idx) => {
                  const whatsappHref = getWhatsAppUrl(generalInquiryMessage, contact.whatsappNumber);
                  return (
                    <div
                      key={contact.id}
                      className="rounded-xl border border-white/14 bg-[#221254]/90 p-5 flex flex-col justify-between gap-5 hover:border-[#C9A84C]/55 transition-colors"
                    >
                      <div>
                        <span className="font-mono tabular-nums text-[11px] font-semibold text-[#E2C675]">
                          Narahubung 0{idx + 1}
                        </span>
                        <h3 className="mt-1.5 text-base sm:text-lg font-bold text-white leading-snug">
                          {contact.name}
                        </h3>
                        <p className="mt-2 font-mono tabular-nums text-sm text-[#E2C675]">
                          {contact.phoneDisplay}
                        </p>
                      </div>

                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[48px] inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C9A84C] px-4 py-3 text-sm font-bold text-[#170C38] hover:bg-[#D9B95E] transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" />
                        <span>Chat WhatsApp</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0" />
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Social Channel Card */}
            <div className="rounded-xl border border-white/12 bg-[#190D40]/70 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#231356] text-[#E2C675] shrink-0">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#E2C675]">Media Sosial Resmi</p>
                  <p className="text-sm font-semibold text-white">
                    {SITE_CONFIG.contact.instagramHandle}
                  </p>
                </div>
              </div>
              {SITE_CONFIG.contact.instagramUrl ? (
                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#E2C675] hover:underline"
                >
                  <span>Kunjungi Instagram</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              ) : (
                <p className="text-xs text-[#B99AE1]">
                  Kanal informasi resmi OPDIM {SITE_CONFIG.organizer.period}
                </p>
              )}
            </div>

            <div className="flex items-start gap-2.5 text-xs text-[#B99AE1] pt-1">
              <ShieldCheck className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5" />
              <span>
                Seluruh informasi resmi, pendaftaran Tally, dan verifikasi kontingen hanya
                dilakukan melalui website myf.my.id dan kedua narahubung resmi panitia di atas.
              </span>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
