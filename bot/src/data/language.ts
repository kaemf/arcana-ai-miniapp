export default function SupportLanguage(language_code?: string): "ru" | "en" | "de" | "sp" | "uk" {
  const normalized = language_code?.toLowerCase().split("-")[0];
  if (normalized === "es" || normalized === "sp") {
    return "sp";
  }

  const languages = ["ru", "en", "de", "uk"] as const;
  if (normalized && (languages as readonly string[]).includes(normalized)) {
    return normalized as "ru" | "en" | "de" | "uk";
  }

  return "ru";
}

export function GuideLanguageSupport(language_code?: string): "ru" | "en" {
  const normalized = language_code?.toLowerCase().split("-")[0];
  return normalized === "en" ? "en" : "ru";
}
