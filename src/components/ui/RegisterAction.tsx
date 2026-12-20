import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { TALLY_FORM_URL, isTallyConfigured } from '../../config/site';
import { useActionModal } from '../../context/ActionModalContext';

interface RegisterActionProps {
  label?: string;
  variant?: 'gold' | 'royal' | 'compact';
  className?: string;
  showIcon?: boolean;
}

export function RegisterAction({
  label = 'Daftar Sekarang',
  variant = 'gold',
  className = '',
  showIcon = true,
}: RegisterActionProps) {
  const { openTallyFallback } = useActionModal();

  const variantClasses = {
    gold: 'min-h-[48px] bg-[#C9A84C] text-[#170C38] hover:bg-[#D9B95E] font-semibold px-6 py-3.5 text-sm sm:text-base shadow-[0_8px_28px_rgba(201,168,76,0.22)] hover:shadow-[0_12px_32px_rgba(201,168,76,0.32)]',
    royal:
      'min-h-[48px] bg-[#2D1B69] text-[#F5F0FC] hover:bg-[#3B2485] border border-[#C9A84C]/40 font-semibold px-6 py-3.5 text-sm sm:text-base',
    compact:
      'min-h-[44px] bg-[#C9A84C] text-[#170C38] hover:bg-[#D9B95E] font-semibold px-4 py-2.5 text-xs sm:text-sm',
  }[variant];

  const baseClasses = `group inline-flex items-center justify-center gap-2 rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer active:scale-[0.98] ${variantClasses} ${className}`;

  if (isTallyConfigured) {
    return (
      <a
        href={TALLY_FORM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClasses}
      >
        <span>{label}</span>
        {showIcon && (
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        )}
      </a>
    );
  }

  return (
    <button type="button" onClick={openTallyFallback} className={baseClasses}>
      <span>{label}</span>
      {showIcon && (
        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </button>
  );
}
