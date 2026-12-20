import React from 'react';
import opdimLogoUrl from '../../assets/images/logo-opdim.webp';
import vistaraLogoUrl from '../../assets/images/logo-vistara.webp';
import vistaraCrestUrl from '../../assets/images/vistara-crest.webp';
import vistaraMascotUrl from '../../assets/images/maskot-vistara.webp';
import { SkeletonImage } from './SkeletonImage';

interface LogoProps {
  className?: string;
  onDark?: boolean;
  priority?: boolean;
}

const hasFixedWidth = (className: string) => /\bw-(?!auto)\S+/.test(className);

export function OpdimLogo({ className = 'h-10 w-auto', priority = false }: LogoProps) {
  return (
    <SkeletonImage
      src={opdimLogoUrl}
      alt="Logo resmi OPDIM Madrasah Aliyah Muhammadiyah Unggulan Kota Gorontalo"
      width={512}
      height={490}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      clipOverflow={false}
      showErrorIcon={false}
      aspectRatio={hasFixedWidth(className) ? undefined : '512 / 490'}
      className={className}
      imgClassName="h-full w-full object-contain select-none"
      skeletonClassName="rounded-lg border border-white/10"
    />
  );
}

export function VistaraLogo({
  className = 'h-10 w-auto',
  onDark = false,
  priority = false,
}: LogoProps) {
  return (
    <SkeletonImage
      src={vistaraLogoUrl}
      alt="Logo resmi Kabinet VISTARA OPDIM 2026/2027"
      width={602}
      height={640}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      clipOverflow={false}
      showErrorIcon={false}
      aspectRatio={hasFixedWidth(className) ? undefined : '602 / 640'}
      className={className}
      imgClassName={`h-full w-full object-contain select-none ${
        onDark
          ? 'drop-shadow-[0_0_2px_rgba(245,240,252,0.55)] drop-shadow-[0_4px_14px_rgba(185,154,225,0.32)]'
          : ''
      }`}
      skeletonClassName="rounded-lg border border-white/10"
    />
  );
}

export function VistaraCrest({
  className = 'h-8 w-auto',
  onDark = true,
  priority = false,
}: LogoProps) {
  return (
    <SkeletonImage
      src={vistaraCrestUrl}
      alt="Emblem Kabinet VISTARA"
      width={256}
      height={210}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      clipOverflow={false}
      showErrorIcon={false}
      aspectRatio={hasFixedWidth(className) ? undefined : '256 / 210'}
      className={className}
      imgClassName={`h-full w-full object-contain select-none ${
        onDark
          ? 'drop-shadow-[0_0_2px_rgba(245,240,252,0.5)] drop-shadow-[0_2px_10px_rgba(185,154,225,0.3)]'
          : ''
      }`}
      skeletonClassName="rounded-md border border-white/10"
    />
  );
}

export function VistaraMascot({ className = 'w-44 h-auto', priority = false }: LogoProps) {
  return (
    <SkeletonImage
      src={vistaraMascotUrl}
      alt="Maskot Kristal VISTARA — Muhammadiyah Youth Festival 2027"
      width={709}
      height={1080}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      clipOverflow={false}
      showErrorIcon={false}
      aspectRatio={hasFixedWidth(className) ? undefined : '709 / 1080'}
      className={className}
      imgClassName="h-full w-full object-contain select-none drop-shadow-[0_14px_28px_rgba(107,63,160,0.34)]"
      skeletonClassName="rounded-2xl border border-white/10"
    />
  );
}

interface OfficialBrandLockupProps {
  theme?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  priority?: boolean;
  className?: string;
}

export function OfficialBrandLockup({
  theme = 'dark',
  size = 'md',
  priority = false,
  className = '',
}: OfficialBrandLockupProps) {
  const heightClasses =
    size === 'sm'
      ? 'h-8 sm:h-9'
      : size === 'lg'
        ? 'h-12 sm:h-14'
        : 'h-10 sm:h-12';

  const dividerHeight = size === 'sm' ? 'h-5' : size === 'lg' ? 'h-8' : 'h-7';

  return (
    <div className={`inline-flex items-center gap-3 sm:gap-4 ${className}`}>
      <OpdimLogo className={`${heightClasses} w-auto shrink-0`} priority={priority} />
      <span
        aria-hidden="true"
        className={`${dividerHeight} w-px shrink-0 ${
          theme === 'dark' ? 'bg-white/18' : 'bg-[#2D1B69]/18'
        }`}
      />
      <VistaraLogo
        className={`${heightClasses} w-auto shrink-0`}
        onDark={theme === 'dark'}
        priority={priority}
      />
    </div>
  );
}

interface BrandEmblemProps {
  className?: string;
}

export function BrandEmblem({ className = 'h-8 w-auto' }: BrandEmblemProps) {
  return <VistaraCrest className={className} onDark priority />;
}
