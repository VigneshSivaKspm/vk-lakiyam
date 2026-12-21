import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';

export function DisclaimerNotice({ variant = 'light', compact = false, className = '' }) {
  const isDark = variant === 'dark';

  return (
    <aside
      aria-label="Informational product notice"
      className={`border px-5 py-4 ${
        isDark
          ? 'border-[#BF9959]/30 bg-[#123E32]/45 text-[#FAF6ED]/85'
          : 'border-[#BF9959]/35 bg-[#F3ECDC]/75 text-[#123E32]/85'
      } ${className}`}
    >
      <div className="flex items-start gap-3.5">
        <ShieldAlert
          className="h-4 w-4 shrink-0 mt-1 text-[#BF9959]"
          aria-hidden="true"
        />
        <div className="space-y-1 text-xs md:text-[13px] leading-relaxed">
          <p className="font-medium tracking-wide uppercase text-[11px] text-[#BF9959]">
            Informational Notice
          </p>
          <p>{siteConfig.disclaimers.informationalNotice}</p>
          {!compact && (
            <p className="opacity-80">{siteConfig.disclaimers.visualPresentationNotice}</p>
          )}
        </div>
      </div>
    </aside>
  );
}
