/**
 * Privacy-Conscious Conversion Event Tracking — CraneBoost Studio
 * Zero invasive tracking cookies, zero fabricated numbers.
 * Dispatches cleanly to configured privacy-friendly analytics providers
 * (Plausible, Umami, or custom listener via window.craneboostAnalytics) when enabled.
 */

export type ConversionEventName =
  | 'homepage_visit'
  | 'portfolio_project_click'
  | 'service_page_visit'
  | 'pricing_section_view'
  | 'contact_button_click'
  | 'enquiry_form_submission'
  | 'whatsapp_click';

export interface ConversionEventProps {
  label?: string;
  category?: string;
  destination?: string;
  package?: string;
  service?: string;
}

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Record<string, string> }) => void;
    umami?: { track: (event: string, data?: Record<string, string>) => void };
    craneboostTrack?: (event: ConversionEventName, props?: ConversionEventProps) => void;
  }
}

export function getAnalyticsInitScript(): string {
  return `
    (() => {
      const dispatchEvent = (name, props = {}) => {
        const cleanProps = {};
        for (const [k, v] of Object.entries(props)) {
          if (v !== undefined && v !== null && String(v).trim() !== '') {
            cleanProps[k] = String(v).trim();
          }
        }
        try {
          if (typeof window.plausible === 'function') {
            window.plausible(name, { props: cleanProps });
          }
          if (window.umami && typeof window.umami.track === 'function') {
            window.umami.track(name, cleanProps);
          }
          window.dispatchEvent(new CustomEvent('craneboost:analytics', { detail: { name, props: cleanProps } }));
        } catch {}
      };

      window.craneboostTrack = dispatchEvent;

      // Page-level visit events
      const path = window.location.pathname.replace(/\\/+$/, '') || '/';
      if (path === '/') dispatchEvent('homepage_visit', { path: '/' });
      if (path === '/services') dispatchEvent('service_page_visit', { path: '/services' });

      // Click delegation for declarative data-track attributes
      document.addEventListener('click', (e) => {
        const target = e.target instanceof Element ? e.target.closest('[data-track]') : null;
        if (!target) return;
        const name = target.getAttribute('data-track');
        if (!name) return;
        dispatchEvent(name, {
          label: target.getAttribute('data-track-label') || target.textContent?.trim().slice(0, 80) || '',
          category: target.getAttribute('data-track-category') || '',
          destination: target.getAttribute('href') || '',
        });
      });

      // Pricing section view observer (fires once per page view)
      const pricingEl = document.getElementById('packages');
      if (pricingEl && 'IntersectionObserver' in window) {
        let pricingTracked = false;
        const obs = new IntersectionObserver((entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && !pricingTracked) {
              pricingTracked = true;
              dispatchEvent('pricing_section_view', { path });
              obs.disconnect();
            }
          }
        }, { threshold: 0.25 });
        obs.observe(pricingEl);
      }
    })();
  `;
}

export const ANALYTICS_META = {
  plausibleEnvVar: 'PUBLIC_PLAUSIBLE_DOMAIN',
  umamiIdEnvVar: 'PUBLIC_UMAMI_WEBSITE_ID',
  umamiSrcEnvVar: 'PUBLIC_UMAMI_SCRIPT_URL',
  trackedEvents: [
    'homepage_visit',
    'portfolio_project_click',
    'service_page_visit',
    'pricing_section_view',
    'contact_button_click',
    'enquiry_form_submission',
    'whatsapp_click',
  ] as ConversionEventName[],
};
