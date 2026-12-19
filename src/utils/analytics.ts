/**
 * Privacy-aware analytics readiness hook.
 * No third-party tracking scripts are loaded or active by default.
 * Connect your consented analytics adapter inside trackEvent once approved.
 */

export type AnalyticsEventName =
  | 'nav_click'
  | 'cta_click'
  | 'service_view'
  | 'project_view'
  | 'article_view'
  | 'form_start'
  | 'form_submit_demo'
  | 'faq_toggle'
  | 'brief_export'
  | 'brief_print';

interface AnalyticsConfig {
  enabled: boolean;
  provider?: (eventName: AnalyticsEventName, payload?: Record<string, string | number | boolean>) => void;
}

const config: AnalyticsConfig = {
  enabled: false,
};

export function configureAnalytics(next: AnalyticsConfig): void {
  config.enabled = next.enabled;
  config.provider = next.provider;
}

export function trackEvent(
  eventName: AnalyticsEventName,
  payload?: Record<string, string | number | boolean>,
): void {
  if (!config.enabled || !config.provider) return;
  try {
    config.provider(eventName, payload);
  } catch {
    // Analytics must never interrupt primary user flows
  }
}
