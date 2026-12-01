import { ChevronDown, ExternalLink, Package } from 'lucide-react';
import { useState } from 'react';
import {
  AFFILIATE_PRODUCT_SPECS,
  buildAmazonEsAffiliateUrl,
} from '../config/affiliate';
import type { UiLocaleStrings } from '../data/locales';

interface AffiliateSectionProps {
  locale: UiLocaleStrings;
}

export function AffiliateShowcase({ locale }: AffiliateSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      aria-labelledby="affiliate-heading"
      className="no-print rounded-xl border border-slate-200 bg-white p-6"
    >
      <div className="flex flex-col gap-2 border-b border-slate-200 pb-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2
            id="affiliate-heading"
            className="font-display text-lg font-semibold text-slate-900"
          >
            {locale.affiliateSection.title}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{locale.affiliateSection.subtitle}</p>
        </div>
        <div className="text-[11px] leading-relaxed text-slate-500 lg:max-w-md lg:text-end">
          <p>{locale.affiliateSection.disclosure}</p>
          <p className="mt-0.5 text-slate-400">{locale.affiliateSection.priceNote}</p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {locale.affiliateSection.items.map((item, idx) => {
          const spec = AFFILIATE_PRODUCT_SPECS[idx] ?? AFFILIATE_PRODUCT_SPECS[0];
          const affiliateHref = buildAmazonEsAffiliateUrl({
            searchQuery: spec.amazonEsQuery,
          });
          const isBroken = Boolean(failedImages[spec.id]);

          return (
            <a
              key={spec.id}
              href={affiliateHref}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="group flex flex-col justify-between overflow-hidden rounded-lg border border-slate-200 bg-[#F8FAFC] transition-colors hover:border-blue-300 hover:bg-white"
            >
              <div>
                <div className="aspect-square w-full overflow-hidden border-b border-slate-200 bg-white">
                  {!isBroken ? (
                    <img
                      src={spec.imageSrc}
                      alt={item.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [spec.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-100 p-4 text-center text-slate-400">
                      <Package className="h-8 w-8" aria-hidden="true" />
                      <span className="text-xs font-medium text-slate-500">
                        {item.category}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-4 pb-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="truncate text-xs font-medium text-slate-500">
                      {item.category}
                    </p>
                    <span className="font-mono-num text-sm font-bold text-slate-900 whitespace-nowrap shrink-0">
                      {spec.approxPriceEur}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-semibold leading-snug text-slate-900 group-hover:text-[#2563EB]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 pt-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
                  <span>{locale.affiliateSection.ctaLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}

interface EditorialGuideSectionProps {
  locale: UiLocaleStrings;
}

export function EditorialGuideSection({ locale }: EditorialGuideSectionProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <section
      id="guide"
      aria-labelledby="editorial-guide-heading"
      className="no-print rounded-xl border border-slate-200 bg-white p-6 md:p-8"
    >
      <div className="max-w-3xl">
        <h2
          id="editorial-guide-heading"
          className="font-display text-2xl font-semibold tracking-tight text-slate-900"
          style={{ textWrap: 'balance' }}
        >
          {locale.editorialSection.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {locale.editorialSection.subtitle}
        </p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {locale.editorialSection.pillars.map((pillar, idx) => (
          <div key={idx} className="border-t border-slate-200 pt-4">
            <h3 className="font-display text-base font-semibold text-slate-900">
              <span className="font-mono-num me-2 text-xs text-slate-400">
                0{idx + 1}.
              </span>
              {pillar.title}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600">
              {pillar.points.map((point, pIdx) => (
                <li key={pIdx} className="flex items-start gap-2">
                  <span
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-10 border-t border-slate-200 pt-8">
        <h3 className="font-display text-lg font-semibold text-slate-900">
          {locale.editorialSection.faqTitle}
        </h3>
        <div className="mt-4 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-[#F8FAFC]">
          {locale.editorialSection.faqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={idx} className="px-4 py-3.5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-start text-sm font-medium text-slate-900"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{faq.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
