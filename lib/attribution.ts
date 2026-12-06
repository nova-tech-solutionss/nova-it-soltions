const CAMPAIGN_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const STORAGE_KEY = "nova-assessment-attribution-v1";
const MAX_VALUE_LENGTH = 120;

export type CampaignAttribution = Partial<Record<(typeof CAMPAIGN_KEYS)[number], string>>;

function validValue(value: string | null): string | undefined {
  if (!value) return undefined;
  const normalized = value.trim().slice(0, MAX_VALUE_LENGTH);
  return /^[\p{L}\p{N} ._~-]+$/u.test(normalized) ? normalized : undefined;
}

export function readCampaignAttribution(search: string): CampaignAttribution {
  const params = new URLSearchParams(search);
  return Object.fromEntries(CAMPAIGN_KEYS.flatMap((key) => {
    const value = validValue(params.get(key));
    return value ? [[key, value]] : [];
  })) as CampaignAttribution;
}

export function saveCampaignAttribution(search: string): CampaignAttribution {
  const current = readCampaignAttribution(search);
  if (typeof window === "undefined") return current;
  try {
    const previous = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) || "{}") as CampaignAttribution;
    const combined = { ...previous, ...current };
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(combined));
    return combined;
  } catch {
    return current;
  }
}

export function getAssessmentHref(context = "", search = ""): string {
  const params = new URLSearchParams();
  if (context) {
    for (const [key, rawValue] of new URLSearchParams(context)) {
      if (["industry", "service"].includes(key) && rawValue) params.set(key, rawValue);
    }
  }
  const campaign = saveCampaignAttribution(search);
  for (const [key, value] of Object.entries(campaign)) if (value) params.set(key, value);
  if (typeof window !== "undefined" && window.location.pathname !== "/assessment") params.set("entry", window.location.pathname.slice(0, 160));
  const query = params.toString();
  return `/assessment${query ? `?${query}` : ""}`;
}

